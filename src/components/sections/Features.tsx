import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { features } from "@/content/features";
import { reveal } from "@/lib/reveal";

const { query, api, more } = features;

/** A frame from the product: a question typed in plain language and the ranked answer. */
function QueryPanel() {
  return (
    <div
      aria-label="Example query and answer"
      role="img"
      className="min-w-0 border border-line bg-void font-mono text-small"
    >
      <p className="flex gap-3 border-b border-line px-4 py-4 sm:px-5">
        <span aria-hidden className="text-muted">
          &gt;
        </span>
        <span>{query.prompt}</span>
      </p>
      <div className="px-4 py-4 sm:px-5">
        <p className="text-eyebrow text-muted">{query.answerLabel}</p>
        <ol className="mt-4 flex flex-col gap-3">
          {query.rows.map((row, index) => (
            <li
              key={row.region}
              className="grid grid-cols-[1.25rem_1fr_auto] items-center gap-3"
            >
              <span className="text-muted">{index + 1}</span>
              <span className="flex flex-col gap-1.5">
                <span className="truncate">{row.region}</span>
                <span className="h-1 bg-surface-2">
                  <span
                    className={
                      index === 0
                        ? "block h-full bg-signal"
                        : "block h-full bg-muted"
                    }
                    style={{ width: `${row.index * 100}%` }}
                  />
                </span>
              </span>
              <span className={index === 0 ? "text-signal" : "text-muted"}>
                {row.index.toFixed(2)}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-eyebrow text-muted">{query.footnote}</p>
      </div>
    </div>
  );
}

function ApiPanel() {
  return (
    <div className="min-w-0 flex-1 border border-line bg-void font-mono text-eyebrow">
      <p className="border-b border-line px-5 py-3 break-all">{api.request}</p>
      <p className="px-5 pt-3 text-muted">{api.status}</p>
      <pre className="overflow-x-auto px-5 pt-2 pb-4 text-muted">
        {api.response}
      </pre>
    </div>
  );
}

export function Features() {
  return (
    <Section id="platform" labelledBy="features-title">
      <SectionLabel aside={features.aside}>{features.eyebrow}</SectionLabel>
      <Heading
        level={2}
        id="features-title"
        className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.045em]"
        {...reveal()}
      >
        {features.title}
      </Heading>

      {/* Two columns of a page, split by a column rule rather than boxed in cards. */}
      <div className="mt-12 grid border-t border-line lg:grid-cols-[1.5fr_1fr] lg:divide-x lg:divide-line">
        <article className="flex flex-col gap-8 py-8 lg:pr-10">
          <div>
            <Heading level={3}>{query.title}</Heading>
            <p className="mt-3 max-w-xl text-copy">{query.text}</p>
          </div>
          <QueryPanel />
        </article>

        <article className="flex flex-col gap-6 border-t border-line py-8 lg:border-t-0 lg:pl-10">
          <div>
            <Heading level={3}>{api.title}</Heading>
            <p className="mt-3 text-copy">{api.text}</p>
          </div>
          <div className="flex flex-1 flex-col">
            <ApiPanel />
          </div>
        </article>
      </div>

      <ul className="grid border-y border-line md:grid-cols-2 md:divide-x md:divide-line">
        {more.map((item) => (
          <li
            key={item.title}
            className="border-t border-line py-6 first:border-t-0 md:border-t-0 md:px-10 md:first:pl-0 md:last:pr-0"
          >
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-xl text-copy">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
