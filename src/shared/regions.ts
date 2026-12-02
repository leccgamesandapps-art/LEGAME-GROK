export const REGIONS = [
  { id: 'Asia', label: 'Asia', flag: '🌏' },
  { id: 'North America', label: 'North America', flag: '🌎' },
  { id: 'South America', label: 'South America', flag: '🌎' },
  { id: 'Europe', label: 'Europe', flag: '🌍' },
  { id: 'Africa', label: 'Africa', flag: '🌍' },
  { id: 'Oceania', label: 'Oceania', flag: '🌏' },
] as const;

export type RegionId = (typeof REGIONS)[number]['id'];
