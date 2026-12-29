import { inject, Injectable } from '@angular/core';
import { Order, OrderStatusId } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { addDays } from '@shared/utils/dates';
import { optionLabel } from '@shared/utils/product-variants';
import { PACKING_DAYS } from '../data/packing-days.data';
import { PickItem } from '../models/pick-item.model';

/** What a seller has to confirm and pack, and until when. */
@Injectable({ providedIn: 'root' })
export class PackingService {
  private readonly order = inject(OrderService);

  /** Oldest first, because that one is due first. */
  orders(sellerId: string, status: OrderStatusId): Order[] {
    return this.order
      .ordersBySeller(sellerId)
      .filter((order) => order.status === status)
      .reverse();
  }

  packBy(order: Order): Date {
    return addDays(this.order.placedOn(order), PACKING_DAYS);
  }

  /** Packed too late, or still not packed after the last moment. */
  isLate(order: Order, now = new Date()): boolean {
    const packed = order.events.find(({ status }) => status === 'packed');
    if (!packed && order.status === 'cancelled') return false;
    return (packed ? new Date(packed.on) : now) > this.packBy(order);
  }

  /** Every colour and size once, with the pieces of all orders. */
  pickItems(orders: readonly Order[]): PickItem[] {
    const items = new Map<string, PickItem>();
    for (const { id, lines } of orders) {
      for (const line of lines) {
        const key = `${line.productId}/${line.variantId}`;
        const item = items.get(key);
        items.set(key, {
          key,
          name: line.name,
          option: optionLabel(line),
          quantity: (item?.quantity ?? 0) + line.quantity,
          orderIds: [...(item?.orderIds ?? []), id],
        });
      }
    }
    return [...items.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  /** Moves the orders one step. Orders that cannot take this step stay as they are. */
  move(orderIds: readonly string[], status: 'confirmed' | 'packed'): void {
    orderIds.forEach((id) => this.order.advance(id, status));
  }
}
