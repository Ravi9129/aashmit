export interface ArticleCard {
  articleId: number;
  /** Used in the address. */
  slug: string;
  title: string;
  summary: string;
  categorySlug: string | null;
  isPublished: boolean;
  publishedAt: string | null;
}

export interface StoreArticle extends ArticleCard {
  /** Paragraphs are separated by an empty line. */
  text: string;
}
