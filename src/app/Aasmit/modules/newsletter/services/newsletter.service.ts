import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Subscriber } from '../models/subscriber.model';

const PATH = '/master/newsletter';
const MAX_PAGE_SIZE = 100;

/** People who asked for news by email. */
@Injectable({ providedIn: 'root' })
export class NewsletterService {
  private readonly api = inject(ApiClient);

  subscribe(email: string): Promise<void> {
    return this.api.send(this.api.post('/store/newsletter', { email }));
  }

  /** Newest first, for the master team. */
  list(): ApiData<Page<Subscriber>> {
    return this.api.load<Page<Subscriber>>(
      () => ({ path: PATH, query: { pageSize: MAX_PAGE_SIZE } }),
      { items: [], total: 0 },
    );
  }

  /** Everyone, page by page. */
  async all(): Promise<Subscriber[]> {
    const subscribers: Subscriber[] = [];
    for (let page = 1; ; page++) {
      const query = { page, pageSize: MAX_PAGE_SIZE };
      const { items, total } = await this.api.send(this.api.get<Page<Subscriber>>(PATH, query));
      subscribers.push(...items);
      if (!items.length || subscribers.length >= total) return subscribers;
    }
  }

  remove(subscriberId: number): Promise<void> {
    return this.api.send(this.api.delete(`${PATH}/${subscriberId}`));
  }
}
