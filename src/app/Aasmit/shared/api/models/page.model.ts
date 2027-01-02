/** One page of a long list, as the API sends it. */
export interface Page<T> {
  items: T[];
  /** Number of records on all pages together. */
  total: number;
}
