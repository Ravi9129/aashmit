import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BuyAgainButton } from '@modules/orders/components/buy-again-button/buy-again-button';
import { OrderActions } from '@modules/orders/components/order-actions/order-actions';
import { OrderView } from '@modules/orders/components/order-view/order-view';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { ChangeDeliveryForm } from '@modules/order-changes/components/change-delivery-form/change-delivery-form';
import { OrderChangeService } from '@modules/order-changes/services/order-change.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { ReturnForm } from './sections/return-form/return-form';
import { ReturnSummary } from './sections/return-summary/return-summary';

/** One order of the shopper: details, tracking, cancel, return and review. */

@Component({
  selector: 'app-order-detail-page',
  imports: [
    BuyAgainButton,
    ChangeDeliveryForm,
    DatePipe,
    EmptyState,
    OrderActions,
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
  private readonly orderService = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly customerId = inject(SessionService).customerId;

  /** From the address. */
  readonly orderId = input.required<string>();

  protected readonly parents = [
    { label: 'My account', path: '/dashboard' },
    { label: 'Your orders', path: '/orders' },
  ];
  protected readonly order = computed(() => {
    const order = this.orderService.orderById(this.orderId());
    return order?.customerId === this.customerId() ? order : undefined;
  });
  protected readonly request = computed(() => this.returnRequest.requestByOrder(this.orderId()));
  protected readonly returnableUntil = computed(() => {
    const order = this.order();
    return order && this.returnRequest.canRequest(order)
      ? this.returnRequest.returnableUntil(order)
      : undefined;
  });
  private readonly orderChange = inject(OrderChangeService);
  protected readonly canChange = computed(() => {
    const order = this.order();
    return !!order && this.orderChange.canChange(order);
  });
  protected readonly isChanging = signal(false);
  protected readonly isReturning = signal(false);
  protected readonly noSteps = [];
}
