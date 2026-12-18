import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sparkline } from "@/components/ui/Sparkline";
import { liveData } from "@/content/liveData";
import { reveal } from "@/lib/reveal";

export function LiveData() {
  return (
    <Section id="live" labelledBy="live-title">
      <div
        {...reveal()}
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <Heading level={2} id="live-title" className="max-w-3xl">
          {liveData.title}
        </Heading>
        <p className="inline-flex items-center gap-2.5 font-mono text-eyebrow text-signal">
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative size-2 rounded-full bg-signal" />
          </span>
          {liveData.liveLabel} · {liveData.window}
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {liveData.metrics.map((metric) => (
          <li
            key={metric.label}
            className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-4 md:p-6"
          >
            <p className="min-h-10 text-eyebrow text-muted md:text-small">
              {metric.label}
            </p>
            <p className="flex items-baseline gap-1 text-h3 font-medium md:text-h2">
              {metric.value}
              {metric.unit && (
                <span className="text-small text-muted md:text-h3">
                  {metric.unit}
                </span>
              )}
            </p>
            <Sparkline
              values={metric.series}
              className="h-8 w-full text-muted"
            />
            <p className="font-mono text-eyebrow text-muted">{metric.trend}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
