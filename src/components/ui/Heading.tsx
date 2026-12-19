import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type HeadingLevel = 1 | 2 | 3;

interface HeadingProps extends ComponentPropsWithoutRef<"h2"> {
  level: HeadingLevel;
}

// Visual size follows the level so every section heading looks consistent.
const levelStyles: Record<HeadingLevel, string> = {
  1: "font-display text-display font-extrabold",
  2: "font-display text-h2 font-bold text-balance",
  3: "font-display text-h3 font-semibold",
};

export function Heading({ level, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn(levelStyles[level], className)} {...props} />;
}
