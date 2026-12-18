import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

/** A small monospaced label above a heading, in sentence case. */
export function Eyebrow({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cn("font-mono text-eyebrow text-muted", className)}
      {...props}
    />
  );
}
