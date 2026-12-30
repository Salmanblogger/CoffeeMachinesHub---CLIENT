export interface PolicySection {
  heading: string;
  body: string;
}

export interface PolicyPage {
  path: string;
  file: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: PolicySection[];
}

export const POLICY_PAGES: {
  shipping: PolicyPage;
  returns: PolicyPage;
  privacy: PolicyPage;
  terms: PolicyPage;
};
export const POLICY_PAGE_LIST: PolicyPage[];
