import { site } from "@/content/site";
import type { ContentLink } from "@/content/types";

export interface EmailFormContent {
  label: string;
  placeholder: string;
  submit: string;
  invalid: string;
  success: string;
}

export interface FinalCtaContent {
  label: string;
  aside: string;
  title: string;
  text: string;
  form: EmailFormContent;
}

export interface FooterContent {
  nav: ContentLink[];
  copyright: string;
  disclaimer: string;
}

export const finalCta: FinalCtaContent = {
  label: "Early access",
  aside: "A few teams at a time",
  title: "Get the preview.",
  text: "We open access a few teams at a time, starting with wildfire and shipping.",
  form: {
    label: "Work email",
    placeholder: "you@company.com",
    submit: "Request early access",
    invalid: "Enter a valid email address.",
    success: "You're on the list.",
  },
};

export const footer: FooterContent = {
  nav: site.nav,
  copyright: "© 2026 Auralis",
  disclaimer: "Auralis is a fictional concept created for portfolio purposes.",
};
