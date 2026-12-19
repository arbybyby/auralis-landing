import type { ComponentPropsWithoutRef, Ref } from "react";

import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type SectionElementProps = ComponentPropsWithoutRef<"section"> & {
  ref?: Ref<HTMLElement>;
};

interface SectionProps extends SectionElementProps {
  as?: "section" | "div";
  /** Id of the heading that names this section. */
  labelledBy?: string;
  /** Classes for the inner container. */
  containerClassName?: string;
  /** Opens the section with a heavy rule, like a new story on a front page. */
  rule?: boolean;
}

export function Section({
  as: tag = "section",
  ref,
  labelledBy,
  className,
  containerClassName,
  rule = true,
  children,
  ...props
}: SectionProps) {
  // "section" and "div" take identical props here; the cast keeps the ref typed as HTMLElement.
  const Tag = tag as "section";
  return (
    <Tag
      ref={ref}
      aria-labelledby={labelledBy}
      // Offsets in-page anchors so the fixed navbar does not cover the heading.
      className={cn("relative scroll-mt-28 py-section", className)}
      {...props}
    >
      <Container className={rule ? undefined : containerClassName}>
        {rule ? (
          // The rule sits inside the gutter, so it lines up with the masthead's.
          <div
            className={cn(
              "border-t-[3px] border-text pt-5",
              containerClassName,
            )}
          >
            {children}
          </div>
        ) : (
          children
        )}
      </Container>
    </Tag>
  );
}
