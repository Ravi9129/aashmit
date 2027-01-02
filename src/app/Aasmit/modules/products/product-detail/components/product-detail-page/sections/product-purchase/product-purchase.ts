import { Component, computed, inject, input, linkedSignal, output } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';
import { CartService } from '@modules/products/bag/services/cart.service';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { QuantityPicker } from '@modules/products/bag/components/quantity-picker/quantity-picker';
import { ProductOptions } from '../product-options/product-options';
import { StockAlertButton } from '../stock-alert-button/stock-alert-button';
import { ShopperLimitsService } from '@modules/products/catalog/services/shopper-limits.service';

/** Options, stock, quantity and the two buy buttons. */

@Component({
  selector: 'app-product-purchase',
  imports: [Icon, ProductOptions, QuantityPicker, StockAlertButton],
  templateUrl: './product-purchase.html',
  styleUrl: './product-purchase.css',
})
export class ProductPurchase {
  protected readonly limits = inject(ShopperLimitsService).limits;
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  private readonly router = inject(Router);

  readonly product = input.required<Product>();
  readonly color = input.required<string>();
  readonly colorChanged = output<string>();

  /** Another product starts without a size. */
  protected readonly size = linkedSignal({
    source: () => this.product().id,
    computation: () => '',
  });
  protected readonly quantity = linkedSignal({
    source: () => this.variant()?.id,
    computation: () => 1,
  });
  protected readonly isSizeMissing = linkedSignal({
    source: () => this.size() + this.product().id,
    computation: () => false,
  });

  protected readonly variant = computed(() =>
    this.product().variants.find(
      (variant) =>
        variant.color === this.color() &&
        (variant.size === undefined || variant.size === this.size()),
    ),
  );
  protected readonly isSaved = computed(() => this.wishlist.has(this.product().id));
  protected readonly isSoldOut = computed(
    () => !this.product().variants.some(({ color, stock }) => color === this.color() && stock > 0),
  );
  /** Sold out option the shopper can wait for. Needs a size when the product has sizes. */
  protected readonly soldOutVariantId = computed(() => {
    const variant = this.variant();
    return variant && !variant.stock ? variant.id : null;
  });
  protected readonly stockText = computed(() => {
    if (this.isSoldOut()) return 'Sold out in this colour';
    const stock = this.variant()?.stock;
    if (stock === undefined) return '';
    if (stock === 0) return 'Sold out in this size';
    return stock <= this.limits().lowStock ? `Only ${stock} left` : 'In stock';
  });
  protected readonly canAddMore = computed(
    () => this.quantity() < Math.min(this.variant()?.stock ?? 1, this.limits().maximumQuantity),
  );

  protected changeQuantity(quantity: number): void {
    this.quantity.set(Math.max(quantity, 1));
  }

  protected addToBag(): void {
    if (this.add()) this.cart.isOpen.set(true);
  }

  protected buyNow(): void {
    if (this.add()) void this.router.navigateByUrl('/checkout');
  }

  protected toggleSaved(): void {
    this.wishlist.toggle(this.product());
  }

  private add(): boolean {
    const variant = this.variant();
    this.isSizeMissing.set(!variant);
    if (!variant?.stock) return false;
    this.cart.add(this.product(), variant.id, this.quantity());
    return true;
  }
}
