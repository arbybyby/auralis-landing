import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sparkline } from "@/components/ui/Sparkline";
import { liveData } from "@/content/liveData";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** An instrument panel set into the page: readouts split by hairlines, no cards. */
export function LiveData() {
  return (
    <Section id="live" labelledBy="live-title">
      <div className="flex items-center justify-between font-mono text-[0.6875rem] text-muted">
        <span>{liveData.label}</span>
        <span className="inline-flex items-center gap-2 text-signal">
          <span aria-hidden className="relative flex size-1.5">
            <span className="absolute inset-0 animate-ping bg-signal opacity-60" />
            <span className="relative size-1.5 bg-signal" />
          </span>
          {liveData.liveLabel} · {liveData.window}
        </span>
      </div>
      <Heading
        level={2}
        id="live-title"
        className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.045em]"
        {...reveal()}
      >
        {liveData.title}
      </Heading>

      <ul className="mt-12 grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {liveData.metrics.map((metric, index) => (
          <li
            key={metric.label}
            className={cn(
              "flex flex-col gap-4 border-line py-6 md:py-8",
              // Hairlines between readouts: every column but the last in its row.
              index % 2 === 0 ? "border-r pr-4 md:pr-6" : "pl-4 md:pl-6",
              index < 2 && "border-b lg:border-b-0",
              "lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0",
            )}
          >
            <p className="min-h-8 font-mono text-[0.6875rem] text-muted">
              {metric.label}
            </p>
            <p className="flex items-baseline gap-1 font-mono text-[clamp(2rem,4.2vw,3.5rem)] leading-none tracking-[-0.04em] tabular-nums">
              {metric.value}
              {metric.unit && (
                <span className="text-[0.45em] text-muted">{metric.unit}</span>
              )}
            </p>
            <Sparkline
              values={metric.series}
              className={cn(
                "h-9 w-full",
                index === 0 ? "text-signal" : "text-text/70",
              )}
            />
            <p className="font-mono text-[0.6875rem] text-copy">
              {metric.trend}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
