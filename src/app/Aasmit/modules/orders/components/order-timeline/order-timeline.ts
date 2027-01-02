import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { ORDER_STATUS_LABELS } from '../../data/order-status.data';
import { Order, ORDER_STEPS } from '../../models/order.model';

/** Every step of the order, with the date of those already done. */

@Component({
  selector: 'app-order-timeline',
  imports: [DatePipe],
  templateUrl: './order-timeline.html',
  styleUrl: './order-timeline.css',
})
export class OrderTimeline {
  readonly order = input.required<Pick<Order, 'events' | 'status' | 'shipment'>>();

  protected readonly steps = computed(() => {
    const { events, status } = this.order();
    const statuses = status === 'cancelled' ? events.map((event) => event.status) : ORDER_STEPS;
    return statuses.map((step) => ({
      status: step,
      label: ORDER_STATUS_LABELS[step].label,
      event: events.find((event) => event.status === step),
    }));
  });
}
