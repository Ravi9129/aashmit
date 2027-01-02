import { StoreArticle } from './store-article.model';

/** What the master team writes. */
export type ArticleDraft = Pick<
  StoreArticle,
  'title' | 'summary' | 'text' | 'categorySlug' | 'isPublished'
>;
