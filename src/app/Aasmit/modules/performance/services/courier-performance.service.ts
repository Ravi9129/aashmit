import { computed, inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { CourierPerformance } from '../models/performance.model';
import { percent } from '../utils/percent';

/** How well each courier delivers. */
@Injectable({ providedIn: 'root' })
export class CourierPerformanceService {
  private readonly order = inject(OrderService);

  /** Most parcels first. */
  readonly couriers = computed(() => {
    const byCourier = new Map<string, Order[]>();
    for (const order of this.order.orders()) {
      const name = order.shipment?.courierName;
      if (name) byCourier.set(name, [...(byCourier.get(name) ?? []), order]);
    }
    return [...byCourier]
      .map(([name, orders]): CourierPerformance => {
        const delivered = orders.filter(({ status }) => status === 'delivered');
        // Orders without a promised day cannot be late.
        const onTime = delivered.filter((order) => this.isOnTime(order)).length;
        return {
          name,
          parcels: orders.length,
          delivered: delivered.length,
          onTheWay: orders.filter(({ status }) => ['shipped', 'out-for-delivery'].includes(status))
            .length,
          failedTries: orders.reduce(
            (sum, { failedDeliveries }) => sum + (failedDeliveries?.length ?? 0),
            0,
          ),
          onTime: delivered.length ? percent(onTime, delivered.length) : null,
        };
      })
      .sort((a, b) => b.parcels - a.parcels);
  });

  /** The whole promised day counts. */
  private isOnTime(order: Order): boolean {
    if (!order.expectedBy) return true;
    const lastMoment = new Date(order.expectedBy).setHours(23, 59, 59, 999);
    return new Date(this.order.deliveredOn(order)!).getTime() <= lastMoment;
  }
}
