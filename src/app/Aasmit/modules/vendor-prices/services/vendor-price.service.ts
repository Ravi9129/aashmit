import { inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { VendorPrice, VendorPriceDetails } from '../models/vendor-price.model';

/** Prices that vendors offer, so the master team can compare them before ordering. */
@Injectable({ providedIn: 'root' })
export class VendorPriceService {
  private readonly records = inject(LocalCollectionService).open<VendorPrice>('vendor-prices', []);

  pricesOfVendor(vendorId: string): VendorPrice[] {
    return this.records.all().filter((price) => price.vendorId === vendorId);
  }

  /** Lowest price first. */
  pricesOfProduct(productId: string): VendorPrice[] {
    return this.records
      .all()
      .filter((price) => price.productId === productId)
      .sort((a, b) => a.unitCost - b.unitCost);
  }

  /** A new price replaces the earlier one of this vendor for the product. */
  save(vendorId: string, details: VendorPriceDetails): void {
    this.records.save({
      ...details,
      id: `${vendorId}-${details.productId}`,
      vendorId,
      changedOn: new Date().toISOString(),
    });
  }

  remove(id: string): void {
    this.records.remove(id);
  }
}
