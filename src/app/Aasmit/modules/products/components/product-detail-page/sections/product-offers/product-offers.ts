import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';

/** Coupons that work for this product. */

@Component({
  selector: 'app-product-offers',
  imports: [DecimalPipe, Icon],
  templateUrl: './product-offers.html',
  styleUrl: './product-offers.css',
})
export class ProductOffers {
  private readonly coupon = inject(CouponService);
  readonly product = input.required<Product>();
  protected readonly coupons = computed(() =>
    this.coupon
      .availableCoupons()
      .filter((item) => this.coupon.covers(item, this.product().department)),
  );
}
