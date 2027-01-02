import { computed, inject, Injectable } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { addDays } from '@shared/utils/dates';

const DAYS = 30;
/** Fewer would say nothing. */
const MINIMUM_PIECES = 3;

/** How often a product was really bought lately. Cancelled orders do not count. */
@Injectable({ providedIn: 'root' })
export class PopularityService {
  private readonly order = inject(OrderService);
  private readonly pieces = computed(() => {
    const from = addDays(new Date().toISOString(), -DAYS);
    const pieces = new Map<string, number>();
    for (const order of this.order.orders()) {
      if (order.status === 'cancelled' || new Date(this.order.placedOn(order)) < from) continue;
      for (const { productId, quantity } of order.lines) {
        pieces.set(productId, (pieces.get(productId) ?? 0) + quantity);
      }
    }
    return pieces;
  });

  /** Pieces bought in the last 30 days, or 0 when there are only a few. */
  boughtLately(productId: string): number {
    const count = this.pieces().get(productId) ?? 0;
    return count >= MINIMUM_PIECES ? count : 0;
  }
}
