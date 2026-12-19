import { site } from "@/content/site";
import type { ContentLink } from "@/content/types";

export interface HeroContent {
  /** Caption under the live globe, as for a figure in print. */
  figure: string;
  headline: string;
  lede: string;
  subtitle: string;
  primaryCta: ContentLink;
  secondaryCta: ContentLink;
  hints: { cursor: string; tilt: string };
}

export const hero: HeroContent = {
  figure: "Fig. 1 · The Earth, rendered live in your browser",
  headline: "See the planet think.",
  lede: "A living model of the Earth, read out loud by machines that watch it every hour.",
  subtitle: site.description,
  primaryCta: { label: "Request early access", href: "#access" },
  secondaryCta: { label: "See live telemetry", href: "#live" },
  hints: {
    cursor: "Move your cursor to turn the globe",
    tilt: "Tilt your device",
  },
};
