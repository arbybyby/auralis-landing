import { StaticPlanetFallback } from "@/components/three/StaticPlanetFallback";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { InteractionHint } from "@/components/ui/InteractionHint";
import { hero } from "@/content/hero";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden pt-32 pb-8 md:pt-36"
    >
      <StaticPlanetFallback />
      {/* Keeps the copy at the lower left legible when the planet turns behind it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-void/90 from-30% to-transparent to-60% lg:bg-linear-to-r lg:from-void/70 lg:from-20% lg:to-45%"
      />
      <Container>
        {/* The headline runs over the planet, set across the full measure like a front page. */}
        <Heading level={1} id="hero-title" className="-ml-[0.04em]">
          {hero.headline}
        </Heading>
      </Container>

      <Container className="mt-auto pt-16">
        <div className="max-w-sm border-t border-line pt-6">
          <p className="text-lede italic">{hero.lede}</p>
          <p className="mt-4 text-copy">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 font-mono text-[0.6875rem] text-muted sm:flex-row sm:justify-between">
          <InteractionHint pointer={hero.hints.cursor} tilt={hero.hints.tilt} />
          <span>{hero.figure}</span>
        </div>
      </Container>
    </section>
  );
}
