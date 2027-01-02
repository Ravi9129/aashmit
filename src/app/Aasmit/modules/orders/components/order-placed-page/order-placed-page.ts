import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { SessionService } from '@users/core/services/session.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-placed-page',
  imports: [DecimalPipe, EmptyState, Icon, RouterLink],
  templateUrl: './order-placed-page.html',
  styleUrl: './order-placed-page.css',
})
export class OrderPlacedPage {
  private readonly order = inject(OrderService);
  private readonly customerId = inject(SessionService).customerId;

  /** From the address. */
  readonly checkoutId = input.required<string>();
  protected readonly orders = computed(() =>
    this.order
      .ordersByCheckout(this.checkoutId())
      .filter(({ customerId }) => customerId === this.customerId()),
  );
  protected readonly isPaid = computed(() => !!this.orders()[0]?.onlinePayment);
  protected readonly isTest = computed(() => !!this.orders()[0]?.onlinePayment?.isTest);
  protected readonly total = computed(() =>
    this.orders().reduce((sum, order) => sum + this.order.totals(order).total, 0),
  );
}
