import { computed, inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { CustomerValue } from '../models/report.model';
import { SalesReportService } from './sales-report.service';

/** What each shopper has ordered. */
@Injectable({ providedIn: 'root' })
export class CustomerReportService {
  private readonly order = inject(OrderService);
  private readonly salesReport = inject(SalesReportService);

  readonly customers = computed(() => {
    const byCustomer = new Map<string, Order[]>();
    // Orders come newest first, so the first one has the latest address.
    for (const order of this.order.orders()) {
      byCustomer.set(order.customerId, [...(byCustomer.get(order.customerId) ?? []), order]);
    }
    return [...byCustomer].map(([id, orders]): CustomerValue => {
      const [latest] = orders;
      const sold = orders.filter(({ status }) => status !== 'cancelled');
      return {
        id,
        name: latest.address.fullName,
        phone: latest.address.phone,
        city: latest.address.city,
        orders: orders.length,
        cancelled: orders.length - sold.length,
        returned: orders.filter((order) => this.salesReport.isReturned(order.id)).length,
        spent: sold.reduce((sum, order) => sum + this.order.totals(order).total, 0),
        lastOrderOn: this.order.placedOn(latest),
      };
    });
  });
}
