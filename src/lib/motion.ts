/**
 * Timing for the page's scroll motion. Durations are in seconds unless a name says otherwise;
 * eases are GSAP ease names. The CSS-only hover effects keep their timings in globals.css.
 */

/** Matches when the visitor has not asked for reduced motion: the only time anything moves. */
export const MOTION_ALLOWED_QUERY = "(prefers-reduced-motion: no-preference)";

/** Section headings fade up once as they scroll into view (hooks/useReveal.ts). */
export const REVEAL = {
  // clamp() keeps the point reachable for elements so near the end of the page that "top 85%"
  // would lie past the furthest the page can scroll.
  start: "clamp(top 85%)",
  duration: 0.8,
  ease: "power3.out",
  /** Pixels an element rises into place. */
  rise: 20,
  /** The reveals start once the browser is idle after the load, or after this long at the latest. */
  startTimeoutMs: 2000,
  /** If the reveals have not finished starting up by now, every element is shown instead. */
  safetyTimeoutMs: 6000,
} as const;
