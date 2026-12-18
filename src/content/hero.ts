import { site } from "@/content/site";
import type { ContentLink } from "@/content/types";

export interface HeroContent {
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryCta: ContentLink;
  secondaryCta: ContentLink;
  hints: { cursor: string; tilt: string; scroll: string };
}

export const hero: HeroContent = {
  eyebrow: "Earth observation, in one model",
  headline: "See the planet think.",
  subtitle: site.description,
  primaryCta: { label: "Request early access", href: "#access" },
  secondaryCta: { label: "See live telemetry", href: "#live" },
  hints: {
    cursor: "Move your cursor to turn the globe",
    tilt: "Tilt your device",
    scroll: "Scroll",
  },
};
