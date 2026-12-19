import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";

import { cn } from "@/lib/utils";

/** Only the primary action carries an arrow. */
type ButtonVariant = "primary" | "ghost";

interface SharedProps {
  variant?: ButtonVariant;
  children: ReactNode;
}

interface ButtonAsLinkProps
  extends SharedProps, Omit<ComponentPropsWithoutRef<"a">, "children"> {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
}

interface ButtonAsButtonProps
  extends SharedProps, Omit<ComponentPropsWithoutRef<"button">, "children"> {
  href?: undefined;
  ref?: Ref<HTMLButtonElement>;
}

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 font-display text-small font-semibold transition duration-300 ease-out-expo";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-void hover:bg-white",
  ghost:
    "px-0 text-text underline decoration-line underline-offset-[6px] hover:decoration-text",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function buttonClasses(variant: ButtonVariant, className?: string): string {
  return cn(base, variants[variant], className);
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = "primary", className, children, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={buttonClasses(variant, className)}>
        {children}
        {variant === "primary" && <ArrowIcon />}
      </a>
    );
  }

  const { variant = "primary", className, children, ...buttonProps } = props;
  return (
    <button
      type="button"
      {...buttonProps}
      className={buttonClasses(variant, className)}
    >
      {children}
      {variant === "primary" && <ArrowIcon />}
    </button>
  );
}
