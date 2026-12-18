import { StaticPlanetFallback } from "@/components/three/StaticPlanetFallback";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { InteractionHint } from "@/components/ui/InteractionHint";
import { hero } from "@/content/hero";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-32"
    >
      <StaticPlanetFallback />
      {/* Keeps the copy legible whichever part of the planet turns behind it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-void/70 from-60% to-transparent to-85% lg:bg-linear-to-r lg:from-30% lg:to-60%"
      />
      <Container>
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <Heading level={1} id="hero-title" className="mt-6 max-w-4xl">
          {hero.headline}
        </Heading>
        <p className="mt-8 max-w-xl text-muted">{hero.subtitle}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="ghost">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-8 flex items-center justify-between font-mono text-eyebrow text-muted">
        <InteractionHint pointer={hero.hints.cursor} tilt={hero.hints.tilt} />
        <span className="flex items-center gap-3 sm:ml-auto">
          {hero.hints.scroll}
          <span aria-hidden className="h-8 w-px bg-line" />
        </span>
      </Container>
    </section>
  );
}
