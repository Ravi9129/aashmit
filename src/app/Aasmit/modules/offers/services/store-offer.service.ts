import { computed, inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Product } from '@shared/models/product.model';
import { StoreCoupon, StoreOffers, StoreQuantityOffer } from '../models/store-offers.model';

/** Coupons and "buy more, save more" for shoppers. The API counts every real discount. */
@Injectable({ providedIn: 'root' })
export class StoreOfferService {
  private readonly offers = inject(ApiClient).load<StoreOffers>(() => '/store/offers', {
    coupons: [],
    quantityOffers: [],
  });

  readonly coupons = computed(() => this.offers.value().coupons);
  /** Fewest pieces first. */
  readonly quantityOffers = computed(() =>
    [...this.offers.value().quantityOffers].sort((a, b) => a.pieces - b.pieces),
  );

  covers({ departmentSlug, storeName }: StoreCoupon, product: Product): boolean {
    return (
      (!departmentSlug || departmentSlug === product.department) &&
      (!storeName || storeName === product.storeName)
    );
  }

  /** Rupees still missing for this coupon. 0 when nothing fits or nothing is missing. */
  missing(coupon: StoreCoupon, items: readonly { product: Product; quantity: number }[]): number {
    const fitting = items
      .filter(({ product }) => this.covers(coupon, product))
      .reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    return fitting ? Math.max(coupon.minimumOrder - fitting, 0) : 0;
  }

  /** The biggest saving that this many pieces reach. */
  bestFor(pieces: number): StoreQuantityOffer | undefined {
    return this.quantityOffers()
      .filter((offer) => offer.pieces <= pieces)
      .sort((a, b) => b.percent - a.percent)[0];
  }

  /** The next offer that saves more than now. */
  nextFor(pieces: number): StoreQuantityOffer | undefined {
    const now = this.bestFor(pieces)?.percent ?? 0;
    return this.quantityOffers().find((offer) => offer.pieces > pieces && offer.percent > now);
  }
}
