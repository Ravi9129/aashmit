import { rupees } from '@shared/utils/rupees';
import { isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { PriceHistoryService } from '@modules/products/price-history/services/price-history.service';
import { Deal } from '../models/deal.model';

/** Longest wait of a browser timer that is always safe. */
const MAX_WAIT_MS = 86_400_000;

/** Limited-time prices. CatalogService puts them on the products shoppers see. */
@Injectable({ providedIn: 'root' })
export class DealService {
  private readonly records = inject(LocalCollectionService).open<Deal>('deals', []);
  private readonly priceHistory = inject(PriceHistoryService);
  private readonly now = signal(Date.now());

  readonly deals = this.records.all;
  readonly activeDeals = computed(() => this.deals().filter((deal) => this.isActive(deal)));

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    // Puts the normal price back at the moment a deal ends, on every open page.
    effect((onCleanup) => {
      const waits = this.activeDeals().map(({ endsOn }) => Date.parse(endsOn) - Date.now());
      if (!waits.length) return;
      const wait = Math.max(Math.min(...waits, MAX_WAIT_MS), 0);
      const timer = setTimeout(() => this.now.set(Date.now()), wait);
      onCleanup(() => clearTimeout(timer));
    });
  }

  isActive({ endsOn, isStopped }: Deal): boolean {
    return !isStopped && Date.parse(endsOn) > this.now();
  }

  /** Returns what is wrong, or null when the deal was saved. */
  start(product: Product, price: number, endsOn: string): string | null {
    if (!(price > 0) || price >= product.price) {
      return `Enter a price below the normal price of ${rupees(product.price)}.`;
    }
    const end = new Date(endsOn);
    if (!(end.getTime() > Date.now())) return 'Choose an end time in the future.';
    this.now.set(Date.now());
    this.priceHistory.startDeal(product.id, product.price, price, end.toISOString());
    this.records.save({
      id: product.id,
      sellerId: product.sellerId,
      price,
      endsOn: end.toISOString(),
    });
    return null;
  }

  stop(id: string): void {
    this.priceHistory.stopDeal(id);
    this.records.update(id, { isStopped: true });
  }
}
