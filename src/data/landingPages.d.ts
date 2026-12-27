export interface LandingSection {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  links?: { label: string; path: string }[];
}
export interface LandingPageData {
  id: string;
  path: string;
  file: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  /** Optional local-entity summary shown near the top of city landing pages. */
  summary?: string;
  /** Optional YYYY-MM-DD freshness date for sitemap lastmod. */
  dateModified?: string;
  image: string;
  whatsapp: string;
  ctaLabel?: string;
  productFilter: { brand?: string; category?: string } | null;
  mapUrl?: string;
  address?: string;
  sections: LandingSection[];
  faqs: { question: string; answer: string }[];
  related: { label: string; path: string }[];
}
export const PRICE_NOTE: string;
export const LANDING_PAGES: LandingPageData[];
export function landingByPath(path: string): LandingPageData | null;
export function landingByBrandSlug(slug: string): LandingPageData | null;
