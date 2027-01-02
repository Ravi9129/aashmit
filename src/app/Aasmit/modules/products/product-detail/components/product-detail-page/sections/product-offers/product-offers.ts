import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { StoreOfferService } from '@modules/offers/services/store-offer.service';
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
  private readonly storeOffer = inject(StoreOfferService);
  readonly product = input.required<Product>();
  protected readonly coupons = computed(() =>
    this.storeOffer.coupons().filter((coupon) => this.storeOffer.covers(coupon, this.product())),
  );
}
