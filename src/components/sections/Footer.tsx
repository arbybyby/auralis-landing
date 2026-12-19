import { Container } from "@/components/ui/Container";
import { footer } from "@/content/finalCta";
import { site } from "@/content/site";

/** Closes the page like the foot of a newspaper: the nameplate set across the full measure. */
export function Footer() {
  return (
    // Solid, so the scene's last state rises from behind the footer instead of under its links.
    <footer className="bg-void pt-16 pb-8">
      <Container>
        <div className="border-t-[3px] border-text pt-6">
          <nav aria-label={site.navLabels.primary}>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-small">
              {footer.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline transition-colors duration-300 hover:text-signal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#top"
            aria-label={site.name}
            className="mt-10 -ml-[0.05em] block font-display text-[min(30vw,37rem)] leading-[0.78] font-extrabold tracking-[-0.06em]"
          >
            {site.name}
          </a>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 font-mono text-[0.6875rem] text-muted sm:flex-row sm:justify-between">
          <p>{footer.copyright}</p>
          <p>{footer.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
