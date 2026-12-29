import { inject, Injectable } from '@angular/core';
import { CartService } from '@modules/products/bag/services/cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { Order } from '../models/order.model';

/** Puts the products of an old order in the bag again. */
@Injectable({ providedIn: 'root' })
export class ReorderService {
  private readonly cart = inject(CartService);
  private readonly catalog = inject(CatalogService);

  /** Returns the names of products that cannot be bought now. */
  addToBag(order: Order): string[] {
    return order.lines.flatMap(({ productId, variantId, quantity, name }) => {
      const product = this.catalog.productById(productId);
      const variant = product?.variants.find(({ id }) => id === variantId);
      if (!product || !variant?.stock) return [name];
      this.cart.add(product, variantId, quantity);
      return [];
    });
  }
}
