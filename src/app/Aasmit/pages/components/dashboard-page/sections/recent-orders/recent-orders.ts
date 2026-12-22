import { Component, computed, input } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { OrderCard } from '@users/components/order-card/order-card';

/** The three newest orders. */

@Component({
  selector: 'app-recent-orders',
  imports: [OrderCard, SectionHeading],
  templateUrl: './recent-orders.html',
  styleUrl: './recent-orders.css',
})
export class RecentOrders {
  readonly orders = input.required<readonly Order[]>();
  protected readonly newest = computed(() => this.orders().slice(0, 3));
}
