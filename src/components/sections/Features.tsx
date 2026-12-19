import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { features } from "@/content/features";
import { reveal } from "@/lib/reveal";

const { query, api, more } = features;

/** A frame from the product: a question typed in plain language and the ranked answer. */
function QueryPanel() {
  return (
    <div
      aria-label="Example query and answer"
      role="img"
      className="rounded-md border border-line bg-void font-mono text-small"
    >
      <p className="flex gap-3 border-b border-line px-5 py-4">
        <span aria-hidden className="text-muted">
          &gt;
        </span>
        <span>{query.prompt}</span>
      </p>
      <div className="px-5 py-4">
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
                <span className="h-1 rounded-full bg-surface-2">
                  <span
                    className={
                      index === 0
                        ? "block h-full rounded-full bg-signal"
                        : "block h-full rounded-full bg-muted"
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
    <div className="flex-1 rounded-md border border-line bg-void font-mono text-eyebrow">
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
      <div {...reveal()}>
        <Eyebrow>{features.eyebrow}</Eyebrow>
        <Heading level={2} id="features-title" className="mt-4 max-w-3xl">
          {features.title}
        </Heading>
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <article className="flex flex-col gap-8 rounded-lg border border-line bg-surface p-6 md:p-8">
          <div>
            <Heading level={3}>{query.title}</Heading>
            <p className="mt-3 max-w-lg text-muted">{query.text}</p>
          </div>
          <QueryPanel />
        </article>

        <article className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 md:p-8">
          <div>
            <Heading level={3}>{api.title}</Heading>
            <p className="mt-3 text-muted">{api.text}</p>
          </div>
          {/* Fills the rest of the card, so both cards end on the same line. */}
          <div className="flex flex-1 flex-col">
            <ApiPanel />
          </div>
        </article>

        <ul className="grid divide-y divide-line rounded-lg border border-line px-6 md:grid-cols-2 md:gap-8 md:divide-y-0 md:px-8 lg:col-span-2">
          {more.map((item) => (
            <li key={item.title} className="py-6">
              <h3 className="font-display font-semibold">{item.title}</h3>
              <p className="mt-2 text-small text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
