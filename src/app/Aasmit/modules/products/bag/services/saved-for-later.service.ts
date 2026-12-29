import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { CartItem, StoredCartLine } from '../models/cart-item.model';
import { CartService } from './cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';

interface SavedLine extends StoredCartLine {
  id: string;
}

/** Products taken out of the bag to buy another time. */
@Injectable({ providedIn: 'root' })
export class SavedForLaterService {
  private readonly cart = inject(CartService);
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<SavedLine>('saved-for-later', []);

  /** Sold out products stay in the list, so they are not forgotten. */
  readonly items = computed<CartItem[]>(() =>
    this.records.all().flatMap(({ productId, variantId, quantity }) => {
      const product = this.catalog.productById(productId);
      const variant = product?.variants.find(({ id }) => id === variantId);
      return product && variant ? [{ product, variant, quantity }] : [];
    }),
  );

  save({ product, variant, quantity }: CartItem): void {
    const line = { productId: product.id, variantId: variant.id, quantity };
    this.records.save({ ...line, id: this.idOf(line) });
    this.cart.setQuantity(product.id, variant.id, 0);
  }

  moveToBag(item: CartItem): void {
    if (!item.variant.stock) return;
    this.cart.add(item.product, item.variant.id, item.quantity);
    this.remove(item);
  }

  remove({ product, variant }: CartItem): void {
    this.records.remove(this.idOf({ productId: product.id, variantId: variant.id }));
  }

  private idOf({ productId, variantId }: Pick<StoredCartLine, 'productId' | 'variantId'>): string {
    return `${productId}:${variantId}`;
  }
}
