import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ArticleCard, StoreArticle } from '../models/store-article.model';

const PATH = '/store/articles';

/** The style guide for shoppers. */
@Injectable({ providedIn: 'root' })
export class StoreArticleService {
  private readonly api = inject(ApiClient);

  /** Newest first. */
  readonly articles = this.api.load<Page<ArticleCard> | ArticleCard[], ArticleCard[]>(
    () => PATH,
    [],
    (answer) => (Array.isArray(answer) ? answer : answer.items),
  );

  article(slug: () => string): ApiData<StoreArticle | null> {
    return this.api.load<StoreArticle, StoreArticle | null>(
      () => `${PATH}/${encodeURIComponent(slug())}`,
      null,
    );
  }
}
