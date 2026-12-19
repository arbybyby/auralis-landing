"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import type { EmailFormContent } from "@/content/finalCta";

type FormStatus = "idle" | "invalid" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface CtaFormProps {
  copy: EmailFormContent;
}

export function CtaForm({ copy }: CtaFormProps) {
  const inputId = useId();
  const messageId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(EMAIL_PATTERN.test(email.trim()) ? "success" : "invalid");
  };

  if (status === "success") {
    return (
      <p
        role="status"
        className="font-display text-h3 font-semibold text-signal"
      >
        {copy.success}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative w-full lg:w-[34rem]"
    >
      <label htmlFor={inputId} className="sr-only">
        {copy.label}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder={copy.placeholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={status === "invalid"}
          aria-describedby={status === "invalid" ? messageId : undefined}
          className="min-h-12 min-w-0 flex-1 border border-line bg-surface px-4 py-3 font-mono text-small text-text placeholder:text-muted focus:border-accent"
        />
        <Button type="submit">{copy.submit}</Button>
      </div>
      <p
        id={messageId}
        role="alert"
        className="absolute top-full mt-3 font-mono text-[0.6875rem] text-signal"
      >
        {status === "invalid" ? copy.invalid : null}
      </p>
    </form>
  );
}
