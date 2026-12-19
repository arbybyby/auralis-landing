import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useCases } from "@/content/useCases";
import { reveal } from "@/lib/reveal";

export function UseCases() {
  const { columns } = useCases;

  return (
    <Section id="use-cases" labelledBy="use-cases-title">
      <SectionLabel>{useCases.label}</SectionLabel>
      <Heading
        level={2}
        id="use-cases-title"
        className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.045em]"
        {...reveal()}
      >
        {useCases.title}
      </Heading>

      <div className="mt-12">
        <div
          aria-hidden
          className="hidden grid-cols-[1.1fr_1.6fr_1fr] gap-10 pb-4 font-mono text-[0.6875rem] text-muted md:grid"
        >
          <span>{columns.industry}</span>
          <span>{columns.question}</span>
          <span>{columns.layers}</span>
        </div>
        <ul className="border-b border-line">
          {useCases.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-line py-6 md:grid-cols-[1.1fr_1.6fr_1fr] md:items-baseline md:gap-10 md:py-8"
            >
              <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-bold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="text-lede text-copy italic">{item.text}</p>
              <p className="font-mono text-[0.6875rem] text-muted">
                {item.layers}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
