import { computed, inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { ONLINE_KIND_LABELS } from '@modules/orders/utils/payment-text';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { Refund, RefundAccount, RefundPayment } from '../models/refund.model';

/**
 * Money that goes back to shoppers: cancelled orders that were paid online, and completed returns.
 * What the wallet paid returns to the wallet by itself. An online order is refunded the way it was paid, a cash order to the UPI ID of the shopper.
 */
@Injectable({ providedIn: 'root' })
export class RefundService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly payments = inject(LocalCollectionService).open<RefundPayment>('refunds', []);
  private readonly accounts = inject(LocalCollectionService).open<RefundAccount>(
    'refund-accounts',
    [],
  );

  readonly refunds = computed(() => this.order.orders().flatMap((order) => this.refundOf(order)));

  refundsByCustomer(customerId: string): Refund[] {
    return this.refunds().filter((refund) => refund.customerId === customerId);
  }

  refundByOrder(orderId: string): Refund | undefined {
    return this.refunds().find((refund) => refund.orderId === orderId);
  }

  accountOf(customerId: string): RefundAccount | undefined {
    return this.accounts.find(customerId);
  }

  saveAccount(customerId: string, upiId: string): void {
    this.accounts.save({ id: customerId, upiId });
  }

  /** Records a refund that was already sent. It does not move money. */
  markPaid(orderId: string, reference: string): void {
    const refund = this.refunds().find((item) => item.orderId === orderId);
    if (refund?.state !== 'due') return;
    const { amount, destination } = refund;
    const paidOn = new Date().toISOString();
    this.payments.save({ id: orderId, amount, destination, reference, paidOn });
  }

  private refundOf(order: Order): Refund[] {
    const amount = this.amount(order);
    if (!amount) return [];
    const payment = this.payments.find(order.id);
    const upiId = this.accountOf(order.customerId)?.upiId;
    const destination =
      payment?.destination ??
      (order.onlinePayment
        ? `Same ${ONLINE_KIND_LABELS[order.onlinePayment.kind]} (${order.onlinePayment.reference})`
        : upiId
          ? `UPI ${upiId}`
          : '');
    return [
      {
        orderId: order.id,
        customerId: order.customerId,
        customerName: order.address.fullName,
        reason: order.status === 'cancelled' ? 'Order cancelled' : 'Product returned',
        amount: payment?.amount ?? amount,
        destination,
        state: payment ? 'paid' : destination ? 'due' : 'needs-account',
        payment,
      },
    ];
  }

  private amount(order: Order): number {
    if (order.status === 'cancelled') {
      return order.onlinePayment ? this.order.totals(order).total : 0;
    }
    const request = this.returnRequest.requestByOrder(order.id);
    return request?.status === 'completed'
      ? Math.min(request.refundAmount, this.order.totals(order).total)
      : 0;
  }
}
