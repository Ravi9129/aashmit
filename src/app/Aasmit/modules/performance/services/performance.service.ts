import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import {
  CourierPerformance,
  SellerPerformance,
  TeamSellerPerformance,
  VendorPerformance,
} from '../models/performance.model';

/** How well sellers, couriers and vendors work. The API counts it. */
@Injectable({ providedIn: 'root' })
export class PerformanceService {
  private readonly api = inject(ApiClient);

  /** The signed-in seller. */
  own(): ApiData<SellerPerformance | null> {
    return this.api.load<SellerPerformance | null>(() => '/seller/reports/performance', null);
  }

  sellers(): ApiData<Page<TeamSellerPerformance>> {
    return this.api.loadAll<TeamSellerPerformance>(() => ({ path: '/master/performance/sellers' }));
  }

  couriers(scope: () => 'delivery' | 'all'): ApiData<CourierPerformance[]> {
    return this.api.load<CourierPerformance[]>(
      () => (scope() === 'all' ? '/master/performance/couriers' : '/logistic/performance'),
      [],
    );
  }

  vendors(): ApiData<VendorPerformance[]> {
    return this.api.load<VendorPerformance[]>(() => '/master/performance/vendors', []);
  }
}
