import { DatePipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BuyAgainButton } from '@modules/orders/components/buy-again-button/buy-again-button';
import { CancelOrderButton } from '@modules/orders/components/cancel-order-button/cancel-order-button';
import { CustomerOrder } from '@modules/orders/models/customer-order.model';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { OrderView } from '@modules/orders/components/order-view/order-view';
import { ChangeDeliveryForm } from '@modules/order-changes/components/change-delivery-form/change-delivery-form';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { ReturnForm } from './sections/return-form/return-form';
import { ReturnSummary } from './sections/return-summary/return-summary';

/** One order of the shopper: details, tracking, cancel, return and review. */

@Component({
  selector: 'app-order-detail-page',
  imports: [
    BuyAgainButton,
    CancelOrderButton,
    ChangeDeliveryForm,
    DatePipe,
    EmptyState,
    OrderView,
    PageHeader,
    ReturnForm,
    ReturnSummary,
    RouterLink,
  ],
  templateUrl: './order-detail-page.html',
  styleUrl: './order-detail-page.css',
})
export class OrderDetailPage {
  /** From the address. */
  readonly orderId = input.required<string>();

  protected readonly parents = [
    { label: 'My account', path: '/dashboard' },
    { label: 'Your orders', path: '/orders' },
  ];
  protected readonly order = inject(CustomerOrderService).order(this.orderId);
  protected readonly isChanging = signal(false);
  protected readonly isReturning = signal(false);

  /** Shows the order as the API answered after a change. */
  protected show(order: CustomerOrder): void {
    this.order.set(order);
    this.isChanging.set(false);
    this.isReturning.set(false);
  }
}
