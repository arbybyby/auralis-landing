export interface ScenarioEvent {
  time: string;
  source: string;
  text: string;
  /** The moment Auralis raised the alert. */
  isAlert?: boolean;
}

export interface ScenarioContent {
  eyebrow: string;
  /** Says the story is a constructed example. */
  note: string;
  title: string;
  text: string;
  events: ScenarioEvent[];
  outcome: { value: string; unit: string; label: string };
}

/** A worked example of one alert, told as a timeline. Illustrative, like the rest of the site. */
export const scenario: ScenarioContent = {
  eyebrow: "Scenario · wildfire",
  note: "Illustrative, built from public data",
  title: "A dry-lightning afternoon in the Alentejo",
  text: "How a single fire gets from a satellite pixel to the team that can act on it.",
  events: [
    {
      time: "14:02",
      source: "GOES / lightning",
      text: "A cluster of strikes crosses dry scrub with no rain under it.",
    },
    {
      time: "14:09",
      source: "VIIRS 375 m",
      text: "One pixel near Odemira reads hot on the afternoon pass.",
    },
    {
      time: "14:11",
      source: "Auralis",
      text: "Hotspot matched to the strike track and wind. Spread cone sent to the regional desk.",
      isAlert: true,
    },
    {
      time: "14:23",
      source: "Regional bulletin",
      text: "The first public report of the fire goes out.",
    },
  ],
  outcome: {
    value: "12",
    unit: "minutes",
    label: "ahead of the first bulletin",
  },
};
