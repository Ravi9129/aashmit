import { Component, computed, input } from '@angular/core';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { OrderStatusId } from '../../models/order.model';

/** Status of an order as a coloured label. */

@Component({
  selector: 'app-order-status',
  imports: [StatusBadge],
  templateUrl: './order-status.html',
  styleUrl: './order-status.css',
})
export class OrderStatus {
  readonly status = input.required<OrderStatusId>();
  protected readonly item = computed(() => ORDER_STATUS_LABELS[this.status()]);
}
