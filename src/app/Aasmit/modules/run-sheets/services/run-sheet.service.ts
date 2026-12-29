import { computed, inject, Injectable } from '@angular/core';
import { OrderService } from '@modules/orders/services/order.service';
import { RunSheet, RunSheetStop } from '../models/run-sheet.model';

/** Parcels that are with a courier, one list for each courier. */
@Injectable({ providedIn: 'root' })
export class RunSheetService {
  private readonly order = inject(OrderService);

  readonly sheets = computed(() => {
    const byCourier = new Map<string, RunSheetStop[]>();
    for (const order of this.order.orders()) {
      if (!order.shipment || !['shipped', 'out-for-delivery'].includes(order.status)) continue;
      const isCash = order.paymentMethod === 'cash-on-delivery';
      const stop = { order, toCollect: isCash ? this.order.totals(order).total : 0 };
      const { courierName } = order.shipment;
      byCourier.set(courierName, [...(byCourier.get(courierName) ?? []), stop]);
    }
    return [...byCourier].map(([courierName, stops]): RunSheet => ({
      courierName,
      stops: stops.sort((a, b) => a.order.address.pinCode.localeCompare(b.order.address.pinCode)),
      toCollect: stops.reduce((sum, stop) => sum + stop.toCollect, 0),
    }));
  });

  /** Marks every shipped parcel of the sheet as out for delivery. */
  start(sheet: RunSheet): void {
    sheet.stops.forEach(({ order }) => this.order.advance(order.id, 'out-for-delivery'));
  }
}
