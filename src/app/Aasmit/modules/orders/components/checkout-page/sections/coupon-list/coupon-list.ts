import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { CartItem } from '@modules/products/bag/models/cart-item.model';

/** Coupons that work for this bag now, so nobody has to remember a code. */
@Component({
  selector: 'app-coupon-list',
  imports: [DecimalPipe],
  templateUrl: './coupon-list.html',
  styleUrl: './coupon-list.css',
})
export class CouponList {
  private readonly coupon = inject(CouponService);

  readonly items = input.required<readonly CartItem[]>();
  readonly usedCodes = input<readonly string[]>([]);
  readonly appliedCode = input<string>();
  readonly chosen = output<string>();

  /** Biggest saving first. */
  protected readonly offers = computed(() =>
    this.coupon
      .availableCoupons()
      .flatMap(({ id }) => {
        const check = this.coupon.check(id, this.items(), this.usedCodes());
        return check.coupon && id !== this.appliedCode() ? [{ id, discount: check.discount }] : [];
      })
      .sort((a, b) => b.discount - a.discount),
  );
}
