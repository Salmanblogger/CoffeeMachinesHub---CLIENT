export interface GuideLink {
  label: string;
  path: string;
}

export interface GuideNote {
  title: string;
  text: string;
}

export interface GuideTable {
  head: string[];
  rows: string[][];
}

export interface GuideItem {
  title: string;
  text: string;
}

export interface CommercialGuide {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  table?: GuideTable;
  notes?: GuideNote[];
  items?: GuideItem[];
  buyerChecks?: string[];
  hubChecks?: string[];
  support?: string;
  links?: GuideLink[];
}

export const GUIDE_PHONE: string;
export const GUIDE_WHATSAPP: string;
export const MACHINE_SIZING_GUIDE: CommercialGuide;
export const GRINDER_BUYER_GUIDE: CommercialGuide;
export const SITE_READINESS_GUIDE: CommercialGuide;
export const MAINTENANCE_GUIDE: CommercialGuide;
export const PREOWNED_GUIDE: CommercialGuide;
export const GUIDES_BY_PAGE: Record<string, string[]>;
export function guideById(id: string): CommercialGuide | null;
export function guidesForPage(pageKey: string): CommercialGuide[];
export function prerenderGuideHtml(pageKey: string): string;
