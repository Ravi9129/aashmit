export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  points?: string[];
}

export interface PolicyContent {
  title: string;
  /** ISO date, e.g. 2026-12-21. */
  updatedOn: string;
  intro: string;
  sections: PolicySection[];
}
