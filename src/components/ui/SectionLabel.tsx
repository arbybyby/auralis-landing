import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: ReactNode;
  /** Right-hand note, such as a source or a caveat. */
  aside?: ReactNode;
  className?: string;
}

/** The mono line under a section's rule: a kicker on the left, a note on the right. */
export function SectionLabel({
  children,
  aside,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-mono text-[0.6875rem] text-muted",
        className,
      )}
    >
      <span>{children}</span>
      {aside && <span>{aside}</span>}
    </div>
  );
}
