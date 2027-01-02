export interface SearchEntry {
  words: string;
  searchCount: number;
  /** Products found the last time. */
  foundCount: number;
  lastSearchedAt: string;
}
