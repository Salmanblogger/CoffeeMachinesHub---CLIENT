export const SHOWROOM_HOURS: {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: string[];
  opens: string;
  closes: string;
}[];

export const SHOWROOM_BRANCHES: Record<string, {
  schemaId: string;
  name: string;
  url: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  latitude: number;
  longitude: number;
  hasMap: string;
  areaServed: string | string[];
}>;

export function branchCityForLanding(id: string): 'lahore' | 'islamabad' | null;
export function branchStoreLd(city: string): Record<string, unknown> | null;
