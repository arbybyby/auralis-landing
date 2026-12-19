import type { TitledItem } from "@/content/types";

export interface QueryAnswerRow {
  region: string;
  /** Risk index, 0 to 1. */
  index: number;
}

export interface FeaturesContent {
  eyebrow: string;
  aside: string;
  title: string;
  query: TitledItem & {
    prompt: string;
    answerLabel: string;
    rows: QueryAnswerRow[];
    footnote: string;
  };
  api: TitledItem & { request: string; status: string; response: string };
  more: TitledItem[];
}

export const features: FeaturesContent = {
  eyebrow: "Platform",
  aside: "Sample answers, illustrative",
  title: "Ask the planet a question",
  query: {
    title: "Questions in plain language",
    text: "Analysts type what they need to know. The model answers with ranked regions, the layers behind each number and how fresh they are.",
    prompt: "Where will wildfire risk peak in the next 7 days?",
    answerLabel: "Fire weather index, 7-day max",
    rows: [
      { region: "Northern Territory, AU", index: 0.81 },
      { region: "Alentejo, PT", index: 0.64 },
      { region: "Central Valley, US", index: 0.58 },
      { region: "Riau, ID", index: 0.41 },
    ],
    footnote: "VIIRS 375 m · ERA5 · GFS 0.25° — answered in 1.8 s",
  },
  api: {
    title: "An API, not a dashboard",
    text: "Every layer the globe shows is one request away, as JSON, GeoTIFF or a STAC item.",
    request: "GET /v1/layers/sst?bbox=-10,35,5,45&at=now",
    status: "200 OK · 38 ms",
    response: `{
  "layer": "sst",
  "unit": "°C",
  "mean": 17.4,
  "source": "OSTIA L4",
  "observed": "2026-06-21T06:00Z"
}`,
  },
  more: [
    {
      title: "One grid for every source",
      text: "Swaths, tiles and point feeds are resampled onto a shared grid and clock, so a fire pixel and a wind field can be compared directly.",
    },
    {
      title: "Forecasts with their error bars",
      text: "Each prediction ships with the spread of its ensemble, not a single confident number.",
    },
  ],
};
