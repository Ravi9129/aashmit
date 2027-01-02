import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { PricePoint } from '../models/price-history.model';

/** Earlier prices, as the API remembers them. */
@Injectable({ providedIn: 'root' })
export class PriceHistoryService {
  private readonly api = inject(ApiClient);

  /** Newest first. Empty until the price changed once. */
  points(productSlug: () => string): ApiData<PricePoint[]> {
    return this.api.load<PricePoint[]>(
      () => `/store/products/${encodeURIComponent(productSlug())}/price-history`,
      [],
      (points) => (points.length > 1 ? [...points].reverse() : []),
    );
  }
}
