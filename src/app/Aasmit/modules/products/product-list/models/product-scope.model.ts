/** Which products a list page is about, before the shopper filters. */
export interface ProductScope {
  /** Slugs. */
  department?: string;
  category?: string;
  brand?: string;
  store?: string;
  /** Words of a search. */
  words?: string;
}
