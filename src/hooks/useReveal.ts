import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { whenIdle } from "@/lib/idle";
import { MOTION_ALLOWED_QUERY, REVEAL } from "@/lib/motion";

/** Set on <html> while the reveals run: only then does globals.css hide what is still waiting. */
const READY_CLASS = "reveals";
/** Marks an element that waits, hidden, to be revealed. */
const WAITING = "data-reveal-waiting";

/** Below the visible screen, the only place where an element can wait hidden without being missed. */
function isBelowFold(element: Element): boolean {
  return element.getBoundingClientRect().top >= window.innerHeight;
}

/**
 * Hides what is still below the fold and fades each piece up, once, as it scrolls into view.
 * Returns the cleanup, which shows everything again.
 */
function startReveals(): () => void {
  const root = document.documentElement;
  const waiting = new Set<HTMLElement>();
  const triggers: ScrollTrigger[] = [];

  const show = (element: HTMLElement) => {
    if (!waiting.delete(element)) return;
    // The tween applies its hidden starting state before the CSS hold lifts, so nothing flashes.
    gsap.fromTo(
      element,
      { opacity: 0, y: REVEAL.rise },
      {
        opacity: 1,
        y: 0,
        duration: REVEAL.duration,
        ease: REVEAL.ease,
        clearProps: "opacity,transform",
      },
    );
    element.removeAttribute(WAITING);
  };

  const showEverything = () => {
    triggers.forEach((trigger) => trigger.kill());
    waiting.forEach((element) => element.removeAttribute(WAITING));
    waiting.clear();
    root.classList.remove(READY_CLASS);
  };

  // Armed before anything is hidden: if the reveals never finish starting up, the page shows in full.
  const safety = window.setTimeout(showEverything, REVEAL.safetyTimeoutMs);

  for (const element of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
    if (!isBelowFold(element)) continue;
    element.setAttribute(WAITING, "");
    waiting.add(element);
    triggers.push(
      ScrollTrigger.create({
        trigger: element,
        start: REVEAL.start,
        once: true,
        onEnter: () => show(element),
      }),
    );
  }
  root.classList.add(READY_CLASS);

  // Keyboard focus never lands on something invisible: whatever it reaches is revealed at once.
  const onFocusIn = (event: FocusEvent) => {
    const held =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>(`[${WAITING}]`)
        : null;
    if (held) show(held);
  };
  document.addEventListener("focusin", onFocusIn);

  // Web fonts change line lengths and heights, so every trigger is measured again once they are in.
  let isActive = true;
  document.fonts.ready.then(() => {
    if (!isActive) return;
    window.clearTimeout(safety);
    ScrollTrigger.refresh();
  });

  return () => {
    isActive = false;
    window.clearTimeout(safety);
    document.removeEventListener("focusin", onFocusIn);
    showEverything();
  };
}

/**
 * Runs the page's scroll reveals (lib/reveal.ts describes the markup). Whatever is on screen when
 * they start stays as it is. With reduced motion none of it runs and the page simply shows in full.
 * Setting up the triggers measures the page, so it waits for a quiet moment after hydration.
 */
export function useReveal(): void {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_ALLOWED_QUERY, (context) => {
      let stopReveals: (() => void) | undefined;
      const start = context.add("start", () => {
        stopReveals = startReveals();
      });
      const cancelStart = whenIdle(() => start(), REVEAL.startTimeoutMs);

      return () => {
        cancelStart();
        stopReveals?.();
      };
    });
    return () => media.revert();
  });
}
