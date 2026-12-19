import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Newsreader,
  Spline_Sans_Mono,
} from "next/font/google";

import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { SkipLink } from "@/components/ui/SkipLink";
import { site } from "@/content/site";

import "./globals.css";

// Display: a grotesque set very large and tight, like a front page.
const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// Reading text is a serif, as in print.
const serif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

// Instrument readouts: numbers, labels, sources.
const mono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The boot script may mark <html> with a class before hydration.
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SkipLink label={site.skipLink} />
        {children}
        <GrainOverlay />
      </body>
    </html>
  );
}
