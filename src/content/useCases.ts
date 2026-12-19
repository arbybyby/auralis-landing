export interface UseCase {
  title: string;
  text: string;
  layers: string;
}

export interface UseCasesContent {
  label: string;
  title: string;
  columns: { industry: string; question: string; layers: string };
  items: UseCase[];
}

export const useCases: UseCasesContent = {
  label: "Use cases",
  title: "Who it is for",
  columns: {
    industry: "Team",
    question: "What they ask",
    layers: "Layers they use",
  },
  items: [
    {
      title: "Wildfire response",
      text: "Which new hotspots are spreading, and towards what?",
      layers: "VIIRS fire, wind, fuel moisture",
    },
    {
      title: "Shipping",
      text: "Which routes will a storm close, and for how long?",
      layers: "AIS, GFS wind and waves",
    },
    {
      title: "Grid operators",
      text: "How much solar will clouds take away this afternoon?",
      layers: "GOES-18 cloud, irradiance",
    },
    {
      title: "Agriculture",
      text: "Which fields are drying out before the eye can see it?",
      layers: "Sentinel-2 NDVI, ERA5 soil moisture",
    },
  ],
};
