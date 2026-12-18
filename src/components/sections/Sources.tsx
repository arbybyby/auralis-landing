import { Container } from "@/components/ui/Container";
import { sourcesContent } from "@/content/sources";

export function Sources() {
  return (
    <section
      aria-labelledby="sources-label"
      className="border-y border-line bg-surface/60 py-14"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p id="sources-label" className="font-mono text-eyebrow text-muted">
            {sourcesContent.label}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-small sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-2">
            {sourcesContent.sources.map((source) => (
              <li key={source.name} className="flex flex-col">
                <span>{source.name}</span>
                <span className="text-eyebrow text-muted">{source.kind}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-3 content-end gap-4 sm:gap-8">
          {sourcesContent.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col-reverse justify-end gap-2 border-t border-line pt-6"
            >
              <dt className="max-w-40 text-eyebrow text-muted sm:text-small">
                {fact.label}
              </dt>
              <dd className="text-h3 font-medium sm:text-h2">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
