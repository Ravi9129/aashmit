import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '@modules/orders/services/order.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SessionService } from '@users/core/services/session.service';
import { ReceiptDocument } from '../receipt-document/receipt-document';

/** Receipt of one order, for the shopper who placed it. */
@Component({
  selector: 'app-order-receipt-page',
  imports: [EmptyState, ReceiptDocument, RouterLink],
  templateUrl: './order-receipt-page.html',
  styleUrl: './order-receipt-page.css',
})
export class OrderReceiptPage {
  private readonly orderService = inject(OrderService);
  private readonly customerId = inject(SessionService).customerId;

  /** From the address. */
  readonly orderId = input.required<string>();
  protected readonly order = computed(() => {
    const order = this.orderService.orderById(this.orderId());
    const isOwn = order?.customerId === this.customerId();
    return isOwn && order?.status !== 'cancelled' ? order : undefined;
  });
}
