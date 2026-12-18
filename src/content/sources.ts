export interface Fact {
  value: string;
  label: string;
}

export interface SourcesContent {
  label: string;
  sources: { name: string; kind: string }[];
  facts: Fact[];
}

/** Public data sources the model ingests, and what they resolve. */
export const sourcesContent: SourcesContent = {
  label: "Ingests",
  sources: [
    { name: "Sentinel-2 MSI", kind: "optical" },
    { name: "Sentinel-1 SAR", kind: "radar" },
    { name: "Landsat 8/9", kind: "optical, thermal" },
    { name: "VIIRS / FIRMS", kind: "active fire" },
    { name: "GOES-18 ABI", kind: "weather" },
    { name: "ECMWF ERA5", kind: "reanalysis" },
    { name: "NOAA GFS 0.25°", kind: "forecast" },
    { name: "AIS", kind: "vessels" },
    { name: "ADS-B", kind: "aircraft" },
  ],
  facts: [
    { value: "10 m", label: "finest optical pixel, Sentinel-2" },
    { value: "375 m", label: "fire detection pixel, VIIRS" },
    { value: "5 days", label: "Sentinel-2 revisit at the equator" },
  ],
};
