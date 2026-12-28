import { inject, Injectable } from '@angular/core';
import { Product, ProductVariant } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { CatalogService } from './catalog.service';

export interface StockAlert {
  id: string;
  customerId: string;
  productId: string;
  variantId: string;
}

/** Shoppers who asked to hear when an option is back in stock. */
@Injectable({ providedIn: 'root' })
export class StockAlertService {
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<StockAlert>('stock-alerts', []);

  has(customerId: string, productId: string, variantId: string): boolean {
    return !!this.records.find(this.idOf(customerId, productId, variantId));
  }

  add(customerId: string, productId: string, variantId: string): void {
    const id = this.idOf(customerId, productId, variantId);
    this.records.save({ id, customerId, productId, variantId });
  }

  remove(id: string): void {
    this.records.remove(id);
  }

  /** Alerts whose option can be bought again. */
  readyFor(customerId: string): { alert: StockAlert; product: Product; variant: ProductVariant }[] {
    return this.records
      .all()
      .filter((alert) => alert.customerId === customerId)
      .flatMap((alert) => {
        const product = this.catalog.productById(alert.productId);
        const variant = product?.variants.find(({ id }) => id === alert.variantId);
        return product && variant?.stock ? [{ alert, product, variant }] : [];
      });
  }

  private idOf(...parts: string[]): string {
    return parts.join(':');
  }
}
