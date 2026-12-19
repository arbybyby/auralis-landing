import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { howItWorks } from "@/content/howItWorks";
import { reveal } from "@/lib/reveal";

export function HowItWorks() {
  return (
    <Section id="how" labelledBy="how-title">
      <SectionLabel>{howItWorks.label}</SectionLabel>
      <Heading
        level={2}
        id="how-title"
        className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.045em]"
        {...reveal()}
      >
        {howItWorks.title}
      </Heading>
      <ol className="mt-12 grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line">
        {howItWorks.steps.map((step) => (
          <li
            key={step.number}
            className="border-t border-line py-8 first:border-t-0 md:border-t-0 md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <p
              aria-hidden
              className="font-display text-[clamp(4.5rem,8vw,7.5rem)] leading-[0.8] font-light tracking-[-0.06em] text-signal"
            >
              {step.number}
            </p>
            <Heading level={3} className="mt-6">
              {step.title}
            </Heading>
            <p className="mt-3 max-w-sm text-copy">{step.text}</p>
            <p className="mt-6 font-mono text-[0.6875rem] text-muted">
              {step.formats}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
