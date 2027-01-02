import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { ReturnInsight } from '../models/return-insight.model';

/** Products that come back most, with the reason and what to do. */
@Injectable({ providedIn: 'root' })
export class ReturnInsightService {
  private readonly api = inject(ApiClient);

  insights(scope: () => TeamScope, query: () => ApiQuery): ApiData<Page<ReturnInsight>> {
    return this.api.load<Page<ReturnInsight>>(
      () => ({
        path: scope() === 'all' ? '/master/return-insights' : '/seller/reports/returns',
        query: query(),
      }),
      { items: [], total: 0 },
    );
  }
}
