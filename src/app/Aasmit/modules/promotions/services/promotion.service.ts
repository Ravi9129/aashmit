import { computed, inject, Injectable } from '@angular/core';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { Promotion } from '../models/promotion.model';

/** Never more than this at the start of a list, so the list stays honest. */
const MAX_FIRST = 2;

/** Products shown first with the word "Sponsored". There is no charge for it yet. */
@Injectable({ providedIn: 'root' })
export class PromotionService {
  private readonly records = inject(LocalCollectionService).open<Promotion>('promotions', []);

  readonly promotions = this.records.all;
  private readonly activeIds = computed(
    () => new Set(this.promotions().flatMap(({ id, status }) => (status === 'active' ? id : []))),
  );

  isActive(productId: string): boolean {
    return this.activeIds().has(productId);
  }

  /** Our own store starts at once. Other sellers wait for the master team. */
  request({ id, sellerId }: Product): void {
    this.records.save({
      id,
      sellerId,
      status: sellerId === OWN_SELLER_ID ? 'active' : 'in-review',
      requestedOn: new Date().toISOString(),
    });
  }

  approve(id: string): void {
    this.records.update(id, { status: 'active' });
  }

  stop(id: string): void {
    this.records.update(id, { status: 'stopped' });
  }

  /** Moves the first promoted products of a list to its start. */
  putFirst(products: readonly Product[]): Product[] {
    const first = products.filter(({ id }) => this.isActive(id)).slice(0, MAX_FIRST);
    return [...first, ...products.filter((product) => !first.includes(product))];
  }
}
