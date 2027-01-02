import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ArticleDraft } from '../models/article.model';
import { StoreArticle } from '../models/store-article.model';

const PATH = '/master/articles';

/** Articles for the master team, also those that are hidden. */
@Injectable({ providedIn: 'root' })
export class ArticleService {
  private readonly api = inject(ApiClient);

  list(): ApiData<StoreArticle[]> {
    return this.api.load<StoreArticle[]>(() => PATH, []);
  }

  add(draft: ArticleDraft): Promise<void> {
    return this.api.send(this.api.post(PATH, draft));
  }

  change({ articleId, ...article }: StoreArticle): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${articleId}`, article));
  }
}
