/** A page of the style guide. */
export interface Article {
  /** Also used in the address. */
  id: string;
  title: string;
  summary: string;
  /** Paragraphs, with an empty line between them. */
  text: string;
  /** Products of this category are shown with it. */
  categorySlug: string;
  /** ISO date. */
  publishedOn: string;
  isPublished: boolean;
}
