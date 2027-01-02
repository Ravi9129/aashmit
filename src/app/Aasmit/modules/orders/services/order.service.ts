import { computed, inject, Injectable } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { createDeliveryCode } from '../utils/delivery-code';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import {
  MAX_DELIVERY_TRIES,
  Order,
  ORDER_STEPS,
  OrderLine,
  OrderStatusId,
  OrderTotals,
  PostalAddress,
} from '../models/order.model';

const CANCELLABLE: readonly OrderStatusId[] = ['placed', 'confirmed', 'packed'];

/** Every order. Status changes happen only here, so the steps cannot be skipped. */
@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly listed = inject(ListedProductService);
  private readonly records = inject(LocalCollectionService).open<Order>('orders', []);

  /** Newest first. */
  readonly orders = computed(() =>
    [...this.records.all()].sort((a, b) => this.placedOn(b).localeCompare(this.placedOn(a))),
  );

  orderById(id: string): Order | undefined {
    return this.records.find(id);
  }

  ordersByCustomer(customerId: string): Order[] {
    return this.orders().filter((order) => order.customerId === customerId);
  }

  ordersBySeller(sellerId: string): Order[] {
    return this.orders().filter((order) => order.sellerId === sellerId);
  }

  ordersByCheckout(checkoutId: string): Order[] {
    return this.orders().filter((order) => order.checkoutId === checkoutId);
  }

  place(order: Order): void {
    this.records.save(order);
    order.lines.forEach((line) =>
      this.listed.changeStock(line.productId, line.variantId, -line.quantity),
    );
  }

  nextStatus(order: Order): OrderStatusId | undefined {
    return order.status === 'cancelled'
      ? undefined
      : ORDER_STEPS[ORDER_STEPS.indexOf(order.status) + 1];
  }

  /** Moves the order one step forward. Asking for any other step does nothing. */
  advance(id: string, status: OrderStatusId, shipment?: Order['shipment']): void {
    const order = this.orderById(id);
    if (!order || this.nextStatus(order) !== status || (status === 'shipped' && !shipment)) return;
    const deliveryCode = status === 'out-for-delivery' ? createDeliveryCode() : undefined;
    this.addEvent(order, status, undefined, {
      ...(shipment && { shipment }),
      ...(deliveryCode && { deliveryCode }),
    });
  }

  /** How the shopper pays at the door. Saved before the order is marked as delivered. */
  collect(id: string, collectedAs: 'cash' | 'upi'): void {
    if (this.orderById(id)?.paymentMethod === 'cash-on-delivery') {
      this.records.update(id, { collectedAs });
    }
  }

  /** See OrderChangeService for when this is allowed. */
  changeDelivery(id: string, address: PostalAddress, deliveryNote: string): void {
    this.records.update(id, { address, deliveryNote });
  }

  canCancel(order: Order): boolean {
    return CANCELLABLE.includes(order.status);
  }

  cancel(id: string, note: string): void {
    const order = this.orderById(id);
    if (order && this.canCancel(order)) this.takeBack(order, note);
  }

  /** Saves a try to deliver that did not work. The last one sends the parcel back. */
  failDelivery(id: string, reason: string): void {
    const order = this.orderById(id);
    if (order?.status !== 'out-for-delivery') return;
    const failedDeliveries = [
      ...(order.failedDeliveries ?? []),
      { on: new Date().toISOString(), reason },
    ];
    this.records.update(id, { failedDeliveries });
    if (failedDeliveries.length >= MAX_DELIVERY_TRIES) {
      this.takeBack(order, `Could not be delivered after ${MAX_DELIVERY_TRIES} tries`);
    }
  }

  /** Cancels the order and puts its products back in stock. */
  private takeBack(order: Order, note: string): void {
    this.addEvent(order, 'cancelled', note);
    order.lines.forEach((line) =>
      this.listed.changeStock(line.productId, line.variantId, line.quantity),
    );
  }

  totals(order: Order): OrderTotals {
    const subtotal = order.lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const pointsDiscount = order.pointsUsed ?? 0;
    const offerDiscount = order.offerDiscount ?? 0;
    const onlineDiscount = order.onlineDiscount ?? 0;
    const discount =
      order.lines.reduce((sum, line) => sum + line.discount, 0) -
      pointsDiscount -
      offerDiscount -
      onlineDiscount;
    const giftFee = order.gift?.fee ?? 0;
    const cashFee = order.cashFee ?? 0;
    const walletUsed = order.walletUsed ?? 0;
    const value =
      subtotal -
      offerDiscount -
      discount -
      pointsDiscount -
      onlineDiscount +
      order.shipping +
      giftFee +
      cashFee;
    return {
      subtotal,
      discount,
      offerDiscount,
      onlineDiscount,
      pointsDiscount,
      shipping: order.shipping,
      giftFee,
      cashFee,
      walletUsed,
      total: value - walletUsed,
      value,
    };
  }

  /** What the shopper paid for some or all pieces of a line. */
  paidFor(line: OrderLine, quantity = line.quantity): number {
    return Math.round((line.price - line.discount / line.quantity) * quantity);
  }

  placedOn(order: Order): string {
    return order.events[0].on;
  }

  deliveredOn(order: Order): string | undefined {
    return order.events.find((event) => event.status === 'delivered')?.on;
  }

  private addEvent(
    order: Order,
    status: OrderStatusId,
    note?: string,
    changes?: Partial<Order>,
  ): void {
    const events = [...order.events, { status, on: new Date().toISOString(), note }];
    this.records.update(order.id, { ...changes, status, events });
  }
}
