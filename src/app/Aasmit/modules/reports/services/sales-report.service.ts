import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { SalesReport } from '../models/report.model';

const NO_SALES: SalesReport = {
  sales: 0,
  orders: 0,
  averageOrder: 0,
  cancelled: 0,
  returned: 0,
  days: [],
  products: [],
  categories: [],
  payments: [],
};

/** Sales of one seller, or of every seller for the master team. */
@Injectable({ providedIn: 'root' })
export class SalesReportService {
  private readonly api = inject(ApiClient);

  report(scope: () => TeamScope, days: () => number): ApiData<SalesReport> {
    return this.api.load<SalesReport>(
      () => ({
        path: scope() === 'all' ? '/master/reports/sales' : '/seller/reports/sales',
        query: { days: days() },
      }),
      NO_SALES,
    );
  }
}
