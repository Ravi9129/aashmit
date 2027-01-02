export interface SizeGuideTable {
  /** Headings. The first one is always the size. */
  columns: string[];
  rows: string[][];
}

/** A table that the master team keeps. Categories name it by its slug. */
export interface SizeGuideRecord extends SizeGuideTable {
  sizeGuideId: number;
  slug: string;
  label: string;
}

/** Form values. */
export type SizeGuideDraft = Omit<SizeGuideRecord, 'sizeGuideId' | 'slug'>;
