export interface Metric {
  label: string;
  value: string;
  unit?: string;
  trend: string;
  /** Hourly readings over the last 24 hours, oldest first. */
  series: number[];
}

export interface LiveDataContent {
  label: string;
  title: string;
  liveLabel: string;
  window: string;
  metrics: Metric[];
}

export const liveData: LiveDataContent = {
  label: "Telemetry",
  title: "What the globe saw while you slept.",
  liveLabel: "Live",
  window: "Last 24 h",
  metrics: [
    {
      label: "Sea surface temp., Bay of Biscay",
      value: "17.4",
      unit: "°C",
      trend: "+0.3 in 7 days",
      series: [
        17.0, 17.0, 16.9, 16.9, 16.9, 17.0, 17.1, 17.2, 17.3, 17.4, 17.5, 17.6,
        17.6, 17.6, 17.5, 17.5, 17.4, 17.3, 17.3, 17.2, 17.3, 17.3, 17.4, 17.4,
      ],
    },
    {
      label: "Active fire detections",
      value: "1,284",
      trend: "−6% in 24 h",
      series: [
        1410, 1392, 1380, 1366, 1350, 1371, 1402, 1388, 1356, 1330, 1311, 1302,
        1296, 1310, 1322, 1305, 1298, 1290, 1301, 1295, 1288, 1280, 1286, 1284,
      ],
    },
    {
      label: "Vessels reporting AIS",
      value: "58,902",
      trend: "+2% in 24 h",
      series: [
        57410, 57520, 57490, 57610, 57740, 57800, 57930, 58010, 58100, 58060,
        58190, 58300, 58350, 58420, 58510, 58470, 58560, 58640, 58700, 58690,
        58760, 58830, 58880, 58902,
      ],
    },
    {
      label: "Cloud-free land, last pass",
      value: "61.3",
      unit: "%",
      trend: "−4.1 pts in 24 h",
      series: [
        66.0, 65.7, 65.1, 64.8, 65.2, 64.9, 64.1, 63.6, 63.9, 63.2, 62.8, 62.4,
        62.9, 62.5, 62.0, 61.7, 62.1, 61.8, 61.4, 61.6, 61.2, 61.0, 61.4, 61.3,
      ],
    },
  ],
};
