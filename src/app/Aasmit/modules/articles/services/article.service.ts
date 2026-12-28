import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { toSlug } from '@shared/utils/create-id';
import { ARTICLES } from '../data/articles.data';
import { Article } from '../models/article.model';

export type ArticleDraft = Pick<Article, 'title' | 'summary' | 'text' | 'categorySlug'>;

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private readonly records = inject(LocalCollectionService).open<Article>('articles', ARTICLES);

  /** Newest first. */
  readonly articles = computed(() =>
    [...this.records.all()].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn)),
  );
  readonly published = computed(() => this.articles().filter(({ isPublished }) => isPublished));

  /** Returns what is wrong, or null when it was published. */
  publish(draft: ArticleDraft): string | null {
    const id = toSlug(draft.title);
    if (!id) return 'Use English letters or numbers in the title.';
    if (this.records.find(id)) return 'Another article has this title.';
    this.records.save({
      ...draft,
      id,
      publishedOn: new Date().toISOString().slice(0, 10),
      isPublished: true,
    });
    return null;
  }

  setPublished(id: string, isPublished: boolean): void {
    this.records.update(id, { isPublished });
  }
}
