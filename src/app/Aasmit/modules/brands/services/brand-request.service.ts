import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { BrandRelationship, BrandRequest, BrandRequestDetails } from '../models/brand.model';

const PATH = '/seller/brand-requests';

/** Brands the signed-in seller asked for. */
@Injectable({ providedIn: 'root' })
export class BrandRequestService {
  private readonly api = inject(ApiClient);

  list(): ApiData<BrandRequest[]> {
    return this.api.load<BrandRequest[]>(() => PATH, []);
  }

  relationships(): ApiData<BrandRelationship[]> {
    return this.api.load<BrandRelationship[]>(() => `${PATH}/relationships`, []);
  }

  send(details: BrandRequestDetails): Promise<void> {
    return this.api.send(this.api.post(PATH, details));
  }
}
