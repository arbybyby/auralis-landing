import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { scenario } from "@/content/scenario";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** The worked example, told as a news story: the figure first, then the report and its log. */
export function Scenario() {
  return (
    <Section id="scenario" labelledBy="scenario-title">
      <div className="flex justify-between font-mono text-[0.6875rem] text-muted">
        <span>{scenario.eyebrow}</span>
        <span>{scenario.note}</span>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-14">
        <p {...reveal()} className="flex flex-col">
          <span className="font-display text-[clamp(7rem,17vw,14rem)] leading-[0.8] font-light tracking-[-0.06em] text-signal">
            {scenario.outcome.value}
          </span>
          <span className="mt-4 font-display text-h3 font-medium">
            {scenario.outcome.unit} {scenario.outcome.label}
          </span>
        </p>

        <div>
          <Heading
            level={2}
            id="scenario-title"
            className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.02]"
          >
            {scenario.title}
          </Heading>
          <p className="mt-6 max-w-2xl text-copy">{scenario.text}</p>

          <ol className="mt-10 border-b border-line">
            {scenario.events.map((event) => (
              <li
                key={event.time}
                className={cn(
                  "grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-1 border-t border-line py-4 md:grid-cols-[4rem_10rem_1fr]",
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
                <span className="font-mono text-[0.6875rem] text-muted md:pt-1">
                  {event.source}
                </span>
                <p
                  className={cn(
                    "col-start-2 md:col-start-3",
                    event.isAlert ? "text-text" : "text-copy",
                  )}
                >
                  {event.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
