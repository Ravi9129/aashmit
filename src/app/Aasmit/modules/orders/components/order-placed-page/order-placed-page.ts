import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Icon } from '@shared/components/icon/icon';
import { CustomerOrderService } from '../../services/customer-order.service';

@Component({
  selector: 'app-order-placed-page',
  imports: [DecimalPipe, EmptyState, Icon, RouterLink],
  templateUrl: './order-placed-page.html',
  styleUrl: './order-placed-page.css',
})
export class OrderPlacedPage {
  /** From the address. */
  readonly checkoutId = input.required<string>();

  protected readonly list = inject(CustomerOrderService).list(() => ({
    checkoutId: this.checkoutId(),
    pageSize: 100,
  }));
  protected readonly orders = computed(() => this.list.value().items);
  protected readonly isPaid = computed(() => !!this.orders()[0]?.onlinePayment);
  protected readonly total = computed(() =>
    this.orders().reduce((sum, { totals }) => sum + (totals?.total ?? 0), 0),
  );
}
