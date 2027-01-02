import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ListingQuality } from '../models/listing-quality.model';

/** How complete the products of the signed-in seller are. */
@Injectable({ providedIn: 'root' })
export class ListingQualityService {
  private readonly api = inject(ApiClient);

  quality(): ApiData<ListingQuality> {
    return this.api.load<ListingQuality>(() => '/seller/listing-quality', {
      average: 0,
      products: [],
    });
  }
}
