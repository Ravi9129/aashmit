import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { StoreOfferService } from '../../services/store-offer.service';
import { CartItem } from '@modules/products/bag/models/cart-item.model';

/** Says how little is missing for the nearest coupon. */
@Component({
  selector: 'app-coupon-progress',
  imports: [DecimalPipe],
  templateUrl: './coupon-progress.html',
  styleUrl: './coupon-progress.css',
})
export class CouponProgress {
  private readonly storeOffer = inject(StoreOfferService);

  readonly items = input.required<readonly CartItem[]>();
  protected readonly nearest = computed(
    () =>
      this.storeOffer
        .coupons()
        .map((coupon) => ({ coupon, missing: this.storeOffer.missing(coupon, this.items()) }))
        .filter(({ missing }) => missing)
        .sort((a, b) => a.missing - b.missing)[0],
  );
}
