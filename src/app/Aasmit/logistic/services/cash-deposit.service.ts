import { computed, inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { CashDeposit, CashDepositStatus, CourierCash } from '../models/cash-deposit.model';

/** Follows cash on delivery from the shopper to the courier to Aasmit. */
@Injectable({ providedIn: 'root' })
export class CashDepositService {
  private readonly order = inject(OrderService);
  private readonly records = inject(LocalCollectionService).open<CashDeposit>('cash-deposits', []);

  /** Newest first. */
  readonly deposits = computed(() =>
    [...this.records.all()].sort((a, b) => b.sentOn.localeCompare(a.sentOn)),
  );

  private readonly cashOrders = computed(() =>
    this.order
      .orders()
      .filter((order) => order.paymentMethod === 'cash-on-delivery' && order.collectedAs !== 'upi'),
  );

  /** Still to be collected from shoppers. */
  readonly toCollect = computed(() =>
    this.sum(
      this.cashOrders().filter(({ status }) => ['shipped', 'out-for-delivery'].includes(status)),
    ),
  );

  /** Collected, but not deposited. One entry for each courier. */
  readonly inHand = computed(() => {
    const deposited = new Set(
      this.deposits().flatMap(({ status, orderIds }) => (status === 'rejected' ? [] : orderIds)),
    );
    const byCourier = new Map<string, Order[]>();
    for (const order of this.cashOrders()) {
      if (order.status !== 'delivered' || deposited.has(order.id)) continue;
      const name = order.shipment?.courierName ?? 'Unknown courier';
      byCourier.set(name, [...(byCourier.get(name) ?? []), order]);
    }
    return [...byCourier].map(([courierName, orders]): CourierCash => ({
      courierName,
      orderIds: orders.map(({ id }) => id),
      amount: this.sum(orders),
    }));
  });

  total(status: CashDepositStatus): number {
    return this.deposits()
      .filter((deposit) => deposit.status === status)
      .reduce((sum, { amount }) => sum + amount, 0);
  }

  deposit(courierName: string, reference: string): void {
    const cash = this.inHand().find((item) => item.courierName === courierName);
    if (!cash) return;
    this.records.save({
      ...cash,
      id: createId('COD'),
      reference,
      sentOn: new Date().toISOString(),
      status: 'sent',
    });
  }

  confirm(id: string): void {
    this.decide(id, 'received');
  }

  /** The orders go back to the courier, who can deposit again. */
  reject(id: string, reason: string): void {
    this.decide(id, 'rejected', reason);
  }

  /** The money of this order has reached Aasmit. */
  isMoneyReceived(order: Order): boolean {
    return (
      order.paymentMethod === 'online' ||
      (order.status === 'delivered' && order.collectedAs === 'upi') ||
      this.deposits().some(
        ({ status, orderIds }) => status === 'received' && orderIds.includes(order.id),
      )
    );
  }

  private decide(id: string, status: CashDepositStatus, statusReason?: string): void {
    if (this.records.find(id)?.status === 'sent') this.records.update(id, { status, statusReason });
  }

  private sum(orders: readonly Order[]): number {
    return orders.reduce((sum, order) => sum + this.order.totals(order).total, 0);
  }
}
