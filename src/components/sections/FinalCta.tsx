import { CtaForm } from "@/components/sections/CtaForm";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { finalCta } from "@/content/finalCta";
import { reveal } from "@/lib/reveal";

export function FinalCta() {
  return (
    <Section id="access" labelledBy="access-title" className="pt-0">
      <div className="grid gap-10 border-t border-line pt-section lg:grid-cols-2 lg:items-end">
        <div {...reveal()}>
          <Heading level={2} id="access-title">
            {finalCta.title}
          </Heading>
          <p className="mt-6 max-w-md text-muted">{finalCta.text}</p>
        </div>
        <CtaForm copy={finalCta.form} />
      </div>
    </Section>
  );
}
