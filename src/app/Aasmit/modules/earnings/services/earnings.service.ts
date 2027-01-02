import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { EarningsSummary } from '../models/earnings-summary.model';

const NOTHING: EarningsSummary = {
  orders: 0,
  ownSales: 0,
  commission: 0,
  sellerFees: 0,
  charges: 0,
  discounts: 0,
  stockCost: 0,
};

/** What Aasmit earned, as the API counts it. */
@Injectable({ providedIn: 'root' })
export class EarningsService {
  private readonly api = inject(ApiClient);

  summary(days: () => number): ApiData<EarningsSummary> {
    return this.api.load<EarningsSummary>(
      () => ({ path: '/master/earnings', query: { days: days() } }),
      NOTHING,
    );
  }
}
