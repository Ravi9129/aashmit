import { rupees } from '@shared/utils/rupees';
import { inject, Injectable } from '@angular/core';
import { ORDER_STATUS_LABELS, RETURN_STATUS_LABELS } from '@modules/orders/data/order-status.data';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { PriceAlertService } from '@modules/products/price-alerts/services/price-alert.service';
import { StockAlertService } from '@modules/products/catalog/services/stock-alert.service';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { optionLabel } from '@shared/utils/product-variants';
import { Refund } from '@users/models/refund.model';
import { RefundService } from '@users/services/refund.service';
import { CustomerNotification } from '../models/notification.model';

/** News for a shopper, worked out from orders, returns, refunds and stock alerts. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly refund = inject(RefundService);
  private readonly support = inject(SupportTicketService);
  private readonly priceAlert = inject(PriceAlertService);
  private readonly stockAlert = inject(StockAlertService);
  private readonly readTimes = inject(LocalCollectionService).open<{ id: string; readOn: string }>(
    'notification-reads',
    [],
  );

  /** Stock and price alerts first, then the newest. */
  notificationsFor(customerId: string): CustomerNotification[] {
    if (!customerId) return [];
    const news = [
      ...this.orderNews(customerId),
      ...this.returnNews(customerId),
      ...this.refundNews(customerId),
      ...this.supportNews(customerId),
    ].sort((a, b) => (b.on ?? '').localeCompare(a.on ?? ''));
    return [...this.stockNews(customerId), ...this.priceNews(customerId), ...news];
  }

  unreadCount(customerId: string): number {
    const readOn = this.readTimes.find(customerId)?.readOn ?? '';
    return this.notificationsFor(customerId).filter(({ on }) => !on || on > readOn).length;
  }

  markRead(customerId: string): void {
    this.readTimes.save({ id: customerId, readOn: new Date().toISOString() });
  }

  private orderNews(customerId: string): CustomerNotification[] {
    return this.order
      .ordersByCustomer(customerId)
      .flatMap(({ id, lines, events, failedDeliveries = [] }) => [
        ...failedDeliveries.map(({ on, reason }) => ({
          id: `${id}-${on}`,
          title: 'We could not deliver your order',
          text: reason,
          path: `/orders/${id}`,
          on,
        })),
        ...events
          .filter(({ status }) => status !== 'placed')
          .map(({ status, on }) => ({
            id: `${id}-${status}`,
            title: `Order ${ORDER_STATUS_LABELS[status].label.toLowerCase()}`,
            text: lines.map(({ name }) => name).join(', '),
            path: `/orders/${id}`,
            on,
          })),
      ]);
  }

  private returnNews(customerId: string): CustomerNotification[] {
    return this.returnRequest
      .requests()
      .filter((request) => request.customerId === customerId && request.statusOn)
      .map(({ id, orderId, status, statusOn, lines }) => ({
        id: `${id}-${status}`,
        title: `Return: ${RETURN_STATUS_LABELS[status].label.toLowerCase()}`,
        text: lines.map(({ name }) => name).join(', '),
        path: `/orders/${orderId}`,
        on: statusOn,
      }));
  }

  private refundNews(customerId: string): CustomerNotification[] {
    return this.refund.refundsByCustomer(customerId).flatMap(({ orderId, amount, payment }) =>
      payment
        ? [
            {
              id: `${orderId}-refund`,
              title: `Refund of ${rupees(amount)} sent`,
              text: payment.destination,
              path: '/payments',
              on: payment.paidOn,
            },
          ]
        : [],
    );
  }

  private supportNews(customerId: string): CustomerNotification[] {
    return this.support
      .tickets()
      .filter(({ owner }) => owner.role === 'customer' && owner.accountId === customerId)
      .flatMap(({ subject, messages }) =>
        messages
          .filter(({ from }) => from === 'team')
          .map(({ on }) => ({
            id: `support-${on}`,
            title: 'Support answered you',
            text: subject,
            path: '/support',
            on,
          })),
      );
  }

  private stockNews(customerId: string): CustomerNotification[] {
    return this.stockAlert.readyFor(customerId).map(({ alert, product, variant }) => ({
      id: alert.id,
      title: 'Back in stock',
      text: `${product.name}, ${optionLabel(variant)}`,
      path: `/products/${product.id}`,
      stockAlertId: alert.id,
    }));
  }

  private priceNews(customerId: string): CustomerNotification[] {
    return this.priceAlert.readyFor(customerId).map(({ alert, product }) => ({
      id: alert.id,
      title: 'The price dropped',
      text: `${product.name} is now ${rupees(product.price)}`,
      path: `/products/${product.id}`,
    }));
  }
}
