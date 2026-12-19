import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { useCases } from "@/content/useCases";
import { reveal } from "@/lib/reveal";

export function UseCases() {
  const { columns } = useCases;

  return (
    <Section id="use-cases" labelledBy="use-cases-title">
      <Heading
        level={2}
        id="use-cases-title"
        className="max-w-3xl"
        {...reveal()}
      >
        {useCases.title}
      </Heading>

      <div className="mt-14">
        <div
          aria-hidden
          className="hidden grid-cols-[1fr_1.6fr_1.2fr] gap-8 pb-4 font-mono text-eyebrow text-muted md:grid"
        >
          <span>{columns.industry}</span>
          <span>{columns.question}</span>
          <span>{columns.layers}</span>
        </div>
        <ul className="border-b border-line">
          {useCases.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_1.6fr_1.2fr] md:gap-8"
            >
              <h3 className="font-display font-semibold">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
              <p className="font-mono text-eyebrow text-muted md:pt-1">
                {item.layers}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
