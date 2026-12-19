import type { TitledItem } from "@/content/types";

export interface Beat extends TitledItem {
  isSolution: boolean;
}

export interface ProblemSolutionContent {
  label: string;
  beats: Beat[];
}

export const problemSolution: ProblemSolutionContent = {
  label: "The problem, and the fix",
  beats: [
    {
      title: "Fragmented",
      text: "Satellites, ground sensors and climate models all speak different languages. Teams stitch them together by hand.",
      isSolution: false,
    },
    {
      title: "Late",
      text: "By the time a report is ready, the situation it describes has already changed.",
      isSolution: false,
    },
    {
      title: "Auralis",
      text: "One model. Every source on the same grid and the same clock, refreshed as new passes land.",
      isSolution: true,
    },
  ],
};
