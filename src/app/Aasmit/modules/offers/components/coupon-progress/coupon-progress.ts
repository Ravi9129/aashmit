import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { CartItem } from '@modules/products/bag/models/cart-item.model';

/** Says how little is missing for the nearest coupon. */
@Component({
  selector: 'app-coupon-progress',
  imports: [DecimalPipe],
  templateUrl: './coupon-progress.html',
  styleUrl: './coupon-progress.css',
})
export class CouponProgress {
  private readonly coupon = inject(CouponService);

  readonly items = input.required<readonly CartItem[]>();
  protected readonly nearest = computed(
    () =>
      this.coupon
        .availableCoupons()
        .map((coupon) => ({ coupon, missing: this.coupon.missing(coupon, this.items()) }))
        .filter(({ missing }) => missing)
        .sort((a, b) => a.missing - b.missing)[0],
  );
}
