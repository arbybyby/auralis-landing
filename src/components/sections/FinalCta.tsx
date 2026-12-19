import { CtaForm } from "@/components/sections/CtaForm";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { finalCta } from "@/content/finalCta";
import { reveal } from "@/lib/reveal";

/** The last call, set as large as the front-page headline. */
export function FinalCta() {
  return (
    <Section id="access" labelledBy="access-title">
      <SectionLabel aside={finalCta.aside}>{finalCta.label}</SectionLabel>
      <h2
        id="access-title"
        {...reveal()}
        className="mt-6 -ml-[0.04em] font-display text-[clamp(3.5rem,12vw,13rem)] leading-[0.84] font-extrabold tracking-[-0.055em]"
      >
        {finalCta.title}
      </h2>
      <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
        <p className="max-w-md text-lede text-copy italic">{finalCta.text}</p>
        <CtaForm copy={finalCta.form} />
      </div>
    </Section>
  );
}
