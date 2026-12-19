import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { problemSolution } from "@/content/problemSolution";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** Three short columns, set like the leaders on a front page; the last one is the answer. */
export function ProblemSolution() {
  return (
    <Section id="problem" labelledBy="problem-label">
      <SectionLabel>
        <span id="problem-label">{problemSolution.label}</span>
      </SectionLabel>
      <div className="mt-8 grid md:grid-cols-3 md:divide-x md:divide-line">
        {problemSolution.beats.map((beat) => (
          <article
            key={beat.title}
            {...reveal()}
            className={cn(
              "border-t border-line py-8 first:border-t-0 first:pt-0 md:border-t-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0",
            )}
          >
            <h2
              className={cn(
                "font-display text-[clamp(2.75rem,6vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.05em]",
                beat.isSolution && "text-signal",
              )}
            >
              {beat.title}
            </h2>
            <p
              className={cn(
                "mt-5 max-w-md text-lede",
                beat.isSolution ? "text-text" : "text-copy",
              )}
            >
              {beat.text}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
