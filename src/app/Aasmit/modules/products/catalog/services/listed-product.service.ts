import { inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { PriceHistoryService } from '@modules/products/price-history/services/price-history.service';
import { OWN_PRODUCTS } from '../data/own-products.data';
import { SELLER_PRODUCTS } from '../data/seller-products.data';
import { ListedProduct, ListingStatus } from '../models/listed-product.model';

/** Every product of every seller, seen by shoppers or not. Shoppers use CatalogService. */
@Injectable({ providedIn: 'root' })
export class ListedProductService {
  private readonly priceHistory = inject(PriceHistoryService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<ListedProduct>('products', [
    ...OWN_PRODUCTS.map((product) => ({ ...product, status: 'live' as const })),
    ...SELLER_PRODUCTS,
  ]);

  readonly products = this.records.all;

  productById(id: string): ListedProduct | undefined {
    return this.records.find(id);
  }

  productsBySeller(sellerId: string): ListedProduct[] {
    return this.products().filter((product) => product.sellerId === sellerId);
  }

  /** A new or edited product. Other sellers wait for approval when the master team wants it. */
  save(product: Product): void {
    const mustWait = product.sellerId !== OWN_SELLER_ID && this.settings().productApprovalRequired;
    const earlier = this.productById(product.id);
    if (earlier) this.priceHistory.change(product.id, earlier.price, product.price);
    this.records.save({
      ...product,
      status: mustWait ? 'in-review' : 'live',
      statusReason: undefined,
    });
  }

  setStatus(id: string, status: ListingStatus, statusReason?: string): void {
    this.records.update(id, { status, statusReason });
  }

  setStock(id: string, variantId: string, stock: number): void {
    const product = this.productById(id);
    if (!product || !Number.isFinite(stock)) return;
    this.records.update(id, {
      variants: product.variants.map((variant) =>
        variant.id === variantId ? { ...variant, stock: Math.max(Math.trunc(stock), 0) } : variant,
      ),
    });
  }

  /** Use a minus number when something is sold. */
  changeStock(id: string, variantId: string, change: number): void {
    const variant = this.productById(id)?.variants.find((item) => item.id === variantId);
    if (variant) this.setStock(id, variantId, variant.stock + change);
  }
}
