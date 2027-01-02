import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomerOrderService } from '@modules/orders/services/customer-order.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { OrderCard } from '../order-card/order-card';

const PAGE_SIZE = 20;

@Component({
  selector: 'app-orders-page',
  imports: [EmptyState, OrderCard, PageHeader, RouterLink],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
})
export class OrdersPage {
  protected readonly size = signal(PAGE_SIZE);
  protected readonly orders = inject(CustomerOrderService).list(() => ({ pageSize: this.size() }));
  /** The API sends at most 100 at once. */
  protected readonly hasMore = computed(
    () => this.orders.value().total > this.size() && this.size() < 100,
  );

  protected showMore(): void {
    this.size.update((size) => size + PAGE_SIZE);
  }
}
