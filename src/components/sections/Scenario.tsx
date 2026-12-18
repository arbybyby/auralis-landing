import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { scenario } from "@/content/scenario";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

export function Scenario() {
  return (
    <Section id="scenario" labelledBy="scenario-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div {...reveal()} className="flex flex-col">
          <Eyebrow>{scenario.eyebrow}</Eyebrow>
          <Heading level={2} id="scenario-title" className="mt-4">
            {scenario.title}
          </Heading>
          <p className="mt-6 mb-10 max-w-md text-muted">{scenario.text}</p>
          <p className="flex flex-col gap-1 border-t border-line pt-6 lg:mt-auto">
            <span className="text-h2 font-medium text-signal">
              {scenario.outcome.value}
            </span>
            <span className="text-small text-muted">
              {scenario.outcome.label}
            </span>
          </p>
        </div>

        <ol className="flex flex-col border-b border-line">
          {scenario.events.map((event) => (
            <li
              key={event.time}
              className={cn(
                "grid flex-1 grid-cols-[3.5rem_1fr] content-start gap-4 border-t border-line py-6 md:grid-cols-[4rem_10rem_1fr]",
                event.isAlert && "border-signal/60",
              )}
            >
              <time
                className={cn(
                  "font-mono text-small",
                  event.isAlert ? "text-signal" : "text-muted",
                )}
              >
                {event.time}
              </time>
              <span className="font-mono text-eyebrow text-muted md:pt-0.5">
                {event.source}
              </span>
              <p
                className={cn(
                  "col-start-2 md:col-start-3",
                  event.isAlert ? "text-text" : "text-muted",
                )}
              >
                {event.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
