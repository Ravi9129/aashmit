import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SearchEntry } from '../models/search-entry.model';

/** What shoppers searched for, those without products first. The API writes it down. */
@Injectable({ providedIn: 'root' })
export class SearchLogService {
  private readonly api = inject(ApiClient);

  list(): ApiData<Page<SearchEntry>> {
    return this.api.loadAll<SearchEntry>(() => ({ path: '/master/searches' }));
  }
}
