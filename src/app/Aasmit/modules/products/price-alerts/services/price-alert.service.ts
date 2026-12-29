import { inject, Injectable } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { PriceAlert } from '../models/price-alert.model';

/** Shoppers who want to hear when a product costs less. */
@Injectable({ providedIn: 'root' })
export class PriceAlertService {
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<PriceAlert>('price-alerts', []);

  has(customerId: string, productId: string): boolean {
    return !!this.records.find(this.idOf(customerId, productId));
  }

  toggle(customerId: string, product: Product): void {
    const id = this.idOf(customerId, product.id);
    if (this.records.find(id)) this.records.remove(id);
    else this.records.save({ id, customerId, productId: product.id, price: product.price });
  }

  /** Alerts whose product is cheaper now. */
  readyFor(customerId: string): { alert: PriceAlert; product: Product }[] {
    return this.records
      .all()
      .filter((alert) => alert.customerId === customerId)
      .flatMap((alert) => {
        const product = this.catalog.productById(alert.productId);
        return product && product.price < alert.price ? [{ alert, product }] : [];
      });
  }

  private idOf(customerId: string, productId: string): string {
    return `${customerId}:${productId}`;
  }
}
