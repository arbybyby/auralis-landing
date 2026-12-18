import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { howItWorks } from "@/content/howItWorks";
import { reveal } from "@/lib/reveal";

export function HowItWorks() {
  return (
    <Section id="how" labelledBy="how-title">
      <Heading level={2} id="how-title" className="max-w-3xl" {...reveal()}>
        {howItWorks.title}
      </Heading>
      <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {howItWorks.steps.map((step) => (
          <li key={step.number} className="border-t border-line pt-6">
            <p className="flex items-baseline gap-3 font-mono text-eyebrow text-muted">
              <span>{step.number}</span>
              <span>{step.formats}</span>
            </p>
            <Heading level={3} className="mt-5">
              {step.title}
            </Heading>
            <p className="mt-3 max-w-xs text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
