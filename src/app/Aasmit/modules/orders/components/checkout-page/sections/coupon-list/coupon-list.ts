import { Component, computed, inject, input, output } from '@angular/core';
import { StoreOfferService } from '@modules/offers/services/store-offer.service';
import { CartItem } from '@modules/products/bag/models/cart-item.model';
import { rupees } from '@shared/utils/rupees';

/** Coupons that fit this bag now, so nobody has to remember a code. */
@Component({
  selector: 'app-coupon-list',
  templateUrl: './coupon-list.html',
  styleUrl: './coupon-list.css',
})
export class CouponList {
  private readonly storeOffer = inject(StoreOfferService);

  readonly items = input.required<readonly CartItem[]>();
  readonly appliedCode = input<string>();
  readonly chosen = output<string>();

  protected readonly offers = computed(() =>
    this.storeOffer
      .coupons()
      .filter(
        (coupon) =>
          coupon.code !== this.appliedCode() &&
          this.items().some(({ product }) => this.storeOffer.covers(coupon, product)) &&
          !this.storeOffer.missing(coupon, this.items()),
      )
      .map(({ code, kind, value }) => ({
        code,
        saving: kind === 'percent' ? `${value}%` : rupees(value),
      })),
  );
}
