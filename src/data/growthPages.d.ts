export interface GrowthPageMeta {
  path: string;
  file: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
}

export interface GrowthFaq {
  question: string;
  answer: string;
}

export interface CafeBundle {
  id: string;
  name: string;
  summary: string;
  fit: string;
  includes: string[];
}

export interface MarketSection {
  h2: string;
  paragraphs: string[];
  links: { label: string; path: string }[];
}

export const ACADEMY_PAGE: GrowthPageMeta;
export const ACADEMY_FACTS: { label: string; value: string }[];
export const ACADEMY_COURSE_POINTS: string[];
export const ACADEMY_DAYS: { day: string; title: string; text: string }[];
export const ACADEMY_AUDIENCE: { title: string; text: string }[];
export const ACADEMY_INCLUDED: string[];
export const ACADEMY_FAQS: GrowthFaq[];
export const BUNDLES_PAGE: GrowthPageMeta;
export const CAFE_BUNDLES: CafeBundle[];
export const BUNDLE_FAQS: GrowthFaq[];
export const OFFICE_PAGE: GrowthPageMeta;
export const OFFICE_POINTS: string[];
export const OFFICE_FAQS: GrowthFaq[];
export const AMC_SECTION: { h2: string; intro: string; bullets: string[] };
export const AMC_FAQS: GrowthFaq[];
export const MARKET_NATIONAL: string;
export const CITY_MARKET: Record<string, MarketSection>;
