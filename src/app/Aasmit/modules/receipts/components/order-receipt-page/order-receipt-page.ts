import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { CustomerRefundService } from '@users/services/customer-refund.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReceiptDocument } from '../receipt-document/receipt-document';

/** Receipt of one order, for the shopper who placed it. */
@Component({
  selector: 'app-order-receipt-page',
  imports: [EmptyState, ReceiptDocument, RouterLink],
  templateUrl: './order-receipt-page.html',
  styleUrl: './order-receipt-page.css',
})
export class OrderReceiptPage {
  /** From the address. */
  readonly orderId = input.required<string>();

  protected readonly loaded = inject(CustomerOrderService).order(this.orderId);
  private readonly refunds = inject(CustomerRefundService).refunds.value;
  protected readonly order = computed(() => {
    const order = this.loaded.value();
    return order?.status === 'cancelled' ? null : order;
  });
  protected readonly refund = computed(() =>
    this.refunds().find(
      ({ orderNumber, status }) => orderNumber === this.orderId() && status === 'paid',
    ),
  );
}
