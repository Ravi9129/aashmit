import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '@modules/orders/services/order.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '../../core/services/session.service';
import { OrderCard } from '../order-card/order-card';

@Component({
  selector: 'app-orders-page',
  imports: [EmptyState, OrderCard, PageHeader, RouterLink],
  templateUrl: './orders-page.html',
  styleUrl: './orders-page.css',
})
export class OrdersPage {
  private readonly order = inject(OrderService);
  private readonly customerId = inject(SessionService).customerId;
  protected readonly orders = computed(() => this.order.ordersByCustomer(this.customerId()));
}
