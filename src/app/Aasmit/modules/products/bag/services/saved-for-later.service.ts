import { computed, inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { SessionService } from '@users/core/services/session.service';
import { CartItem } from '../models/cart-item.model';
import { CustomerBagService } from './customer-bag.service';

/** Products taken out of the bag to buy another time. Visitors sign in first. */
@Injectable({ providedIn: 'root' })
export class SavedForLaterService {
  private readonly catalog = inject(CatalogService);
  private readonly customerBag = inject(CustomerBagService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly router = inject(Router);

  /** Sold out products stay in the list, so they are not forgotten. */
  readonly items = computed<CartItem[]>(() =>
    this.customerBag.bag.value().savedLines.flatMap(({ productId, variantId, quantity }) => {
      const product = this.catalog.productById(productId);
      const variant = product?.variants.find(({ id }) => id === variantId);
      return product && variant ? [{ product, variant, quantity }] : [];
    }),
  );

  save({ variant }: CartItem): void {
    if (this.customerId()) void this.customerBag.saveForLater(variant.id);
    else void this.router.navigate(['/sign-in'], { queryParams: { returnUrl: this.router.url } });
  }

  moveToBag({ variant }: CartItem): void {
    if (variant.stock) void this.customerBag.moveToBag(variant.id);
  }

  remove({ variant }: CartItem): void {
    void this.customerBag.setQuantity(variant.id, 0);
  }
}
