import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Brand, BrandRequest } from '../models/brand.model';

/** Brands and the requests of sellers, for the master team. */
@Injectable({ providedIn: 'root' })
export class BrandService {
  private readonly api = inject(ApiClient);

  list(): ApiData<Brand[]> {
    return this.api.load<Brand[]>(() => '/master/brands', []);
  }

  requests(): ApiData<Page<BrandRequest>> {
    return this.api.loadAll<BrandRequest>(() => ({ path: '/master/brand-requests' }));
  }

  approve(brandRequestId: number): Promise<void> {
    return this.api.send(this.api.post(`/master/brand-requests/${brandRequestId}/approve`));
  }

  reject(brandRequestId: number, reason: string): Promise<void> {
    return this.api.send(
      this.api.post(`/master/brand-requests/${brandRequestId}/reject`, { reason }),
    );
  }

  setActive({ brandId, name, description }: Brand, isActive: boolean): Promise<void> {
    return this.api.send(
      this.api.put(`/master/brands/${brandId}`, { name, description, isActive }),
    );
  }
}
