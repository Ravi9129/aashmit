import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { StoreCheck } from '../models/store-check.model';

/** Things that may need a look, as the API finds them. */
@Injectable({ providedIn: 'root' })
export class StoreCheckService {
  private readonly api = inject(ApiClient);

  checks(query: () => ApiQuery): ApiData<Page<StoreCheck>> {
    return this.api.load<Page<StoreCheck>>(() => ({ path: '/master/checks', query: query() }), {
      items: [],
      total: 0,
    });
  }
}
