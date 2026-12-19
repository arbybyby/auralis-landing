export interface Step {
  number: string;
  title: string;
  text: string;
  formats: string;
}

export interface HowItWorksContent {
  label: string;
  title: string;
  steps: Step[];
}

export const howItWorks: HowItWorksContent = {
  label: "How it works",
  title: "From raw signal to a decision",
  steps: [
    {
      number: "01",
      title: "Connect",
      text: "Point Auralis at public archives, your sensors or a bucket of your own files.",
      formats: "STAC · GeoTIFF · NetCDF · Kafka",
    },
    {
      number: "02",
      title: "Fuse",
      text: "Every source is aligned in space and time and checked against the others.",
      formats: "0.1° grid · 15 min clock",
    },
    {
      number: "03",
      title: "Anticipate",
      text: "Forecasts and anomalies come back with the evidence behind them.",
      formats: "Alerts · API · Webhooks",
    },
  ],
};
