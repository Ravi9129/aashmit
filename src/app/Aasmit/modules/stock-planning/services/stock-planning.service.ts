import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { StockNeed } from '../models/stock-need.model';

/** What our own store should order again, as the API counts it. */
@Injectable({ providedIn: 'root' })
export class StockPlanningService {
  private readonly api = inject(ApiClient);

  needs(query: () => ApiQuery): ApiData<Page<StockNeed>> {
    return this.api.load<Page<StockNeed>>(
      () => ({ path: '/master/stock-planning', query: query() }),
      { items: [], total: 0 },
    );
  }
}
