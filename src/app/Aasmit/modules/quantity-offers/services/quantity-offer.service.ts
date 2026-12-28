import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { QUANTITY_OFFERS } from '../data/quantity-offers.data';
import { QuantityOffer } from '../models/quantity-offer.model';

/** "Buy more, save more" for the whole bag. Aasmit pays for it, like coupons. */
@Injectable({ providedIn: 'root' })
export class QuantityOfferService {
  private readonly records = inject(LocalCollectionService).open<QuantityOffer>(
    'quantity-offers',
    QUANTITY_OFFERS,
  );

  /** Fewest pieces first. */
  readonly offers = computed(() => [...this.records.all()].sort((a, b) => a.pieces - b.pieces));
  readonly activeOffers = computed(() => this.offers().filter(({ isActive }) => isActive));

  save(pieces: number, percent: number): void {
    this.records.save({ id: String(pieces), pieces, percent, isActive: true });
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }

  /** The biggest saving that this many pieces reach. */
  bestFor(pieces: number): QuantityOffer | undefined {
    return this.activeOffers()
      .filter((offer) => offer.pieces <= pieces)
      .sort((a, b) => b.percent - a.percent)[0];
  }

  /** The next offer that saves more than now. */
  nextFor(pieces: number): QuantityOffer | undefined {
    const now = this.bestFor(pieces)?.percent ?? 0;
    return this.activeOffers().find((offer) => offer.pieces > pieces && offer.percent > now);
  }

  discount(pieces: number, subtotal: number): number {
    return Math.round((subtotal * (this.bestFor(pieces)?.percent ?? 0)) / 100);
  }
}
