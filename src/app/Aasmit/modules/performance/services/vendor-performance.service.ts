import { computed, inject, Injectable } from '@angular/core';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { VendorService } from '@vendor/services/vendor.service';
import { receivedPieces } from '@vendor/utils/received-pieces';
import { VendorPerformance } from '../models/performance.model';
import { percent } from '../utils/percent';

/** How well each vendor supplies our own store. */
@Injectable({ providedIn: 'root' })
export class VendorPerformanceService {
  private readonly vendor = inject(VendorService);
  private readonly purchaseOrder = inject(PurchaseOrderService);

  readonly vendors = computed(() =>
    this.vendor.vendors().map(({ id, name }): VendorPerformance => {
      const orders = this.purchaseOrder.purchaseOrdersByVendor(id);
      const sent = orders.filter(({ dispatchedOn }) => dispatchedOn);
      const inTime = sent.filter(
        ({ dispatchedOn, neededBy }) => dispatchedOn!.slice(0, 10) <= neededBy.slice(0, 10),
      );
      const received = orders.filter(({ status }) => status === 'received');
      return {
        id,
        name,
        orders: orders.length,
        onTime: sent.length ? percent(inTime.length, sent.length) : null,
        received: received.reduce((sum, order) => sum + receivedPieces(order), 0),
        damaged: received.reduce((sum, order) => sum + (order.receipt?.damagedPieces ?? 0), 0),
      };
    }),
  );
}
