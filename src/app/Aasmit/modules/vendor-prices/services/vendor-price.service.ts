import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { VendorPrice, VendorPriceDetails, VendorProduct } from '../models/vendor-price.model';

/** Prices that vendors ask for products of our own store. */
@Injectable({ providedIn: 'root' })
export class VendorPriceService {
  private readonly api = inject(ApiClient);

  /** The price list of the signed-in vendor. */
  own(): ApiData<VendorPrice[]> {
    return this.api.load<VendorPrice[]>(() => '/vendor/prices', []);
  }

  products(): ApiData<VendorProduct[]> {
    return this.api.load<VendorProduct[]>(() => '/vendor/prices/products', []);
  }

  async save({ productId, ...price }: VendorPriceDetails): Promise<void> {
    await this.api.send(this.api.put(`/vendor/prices/${productId}`, price));
  }

  async remove(productId: number): Promise<void> {
    await this.api.send(this.api.delete(`/vendor/prices/${productId}`));
  }

  /** Cheapest first, for the master team. */
  ofProduct(productId: () => string): ApiData<VendorPrice[]> {
    return this.api.load<VendorPrice[]>(
      () => `/master/purchase-orders/products/${productId()}/prices`,
      [],
    );
  }
}
