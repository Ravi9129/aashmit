import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { TeamOrder } from '../../models/team-order.model';
import { placedOn } from '../../utils/placed-on';
import { OrderStatus } from '../order-status/order-status';

@Component({
  selector: 'app-order-table',
  imports: [DatePipe, DecimalPipe, EmptyState, OrderStatus, RouterLink],
  templateUrl: './order-table.html',
  styleUrl: './order-table.css',
})
export class OrderTable {
  readonly orders = input.required<readonly TeamOrder[]>();
  /** Address of the order pages, for example `/seller/orders`. */
  readonly basePath = input.required<string>();
  readonly showSeller = input(false);

  protected readonly rows = computed(() =>
    this.orders().map(({ order }) => ({
      order,
      placedOn: placedOn(order),
      total: order.totals.value,
      pieces: order.lines.reduce((sum, { quantity }) => sum + quantity, 0),
    })),
  );
}
