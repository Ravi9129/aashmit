/** How often some words were searched. No shopper is saved with it. */
export interface SearchLog {
  /** The words, in small letters. */
  id: string;
  count: number;
  /** Products found the last time. */
  found: number;
  lastOn: string;
}
