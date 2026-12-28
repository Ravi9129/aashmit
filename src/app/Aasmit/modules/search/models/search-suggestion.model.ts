/** One line below the search field. */
export interface SearchSuggestion {
  label: string;
  /** What kind of result it is, such as "Category". */
  hint: string;
  path: string;
  queryParams?: Record<string, string>;
}
