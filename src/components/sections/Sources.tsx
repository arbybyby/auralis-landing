import { Container } from "@/components/ui/Container";
import { sourcesContent } from "@/content/sources";

export function Sources() {
  return (
    // Opaque, so the globe never shows through the numbers.
    <section
      aria-labelledby="sources-label"
      className="relative border-y border-line bg-void py-12 md:py-16"
    >
      <Container>
        <dl className="grid grid-cols-3 divide-x divide-line">
          {sourcesContent.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-3 px-3 first:pl-0 last:pr-0 sm:px-8"
            >
              <dd className="order-first font-display text-[clamp(1.75rem,5vw,4.5rem)] leading-none font-light tracking-[-0.04em]">
                {fact.value}
              </dd>
              <dt className="font-mono text-[0.6875rem] text-muted">
                {fact.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 md:mt-14 md:flex-row md:gap-8">
          <p
            id="sources-label"
            className="shrink-0 font-mono text-eyebrow text-muted md:w-24"
          >
            {sourcesContent.label}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-eyebrow md:flex md:flex-wrap md:gap-y-2">
            {sourcesContent.sources.map((source) => (
              <li key={source.name} className="flex flex-col md:block">
                {source.name} <span className="text-muted">{source.kind}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
