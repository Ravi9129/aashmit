import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SessionService } from '@users/core/services/session.service';
import { PurchaseOrderStatus } from '../../models/purchase-order.model';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { PurchaseOrderTable } from '../purchase-order-table/purchase-order-table';

@Component({
  selector: 'app-vendor-orders-page',
  imports: [ConsolePage, PurchaseOrderTable],
  templateUrl: './vendor-orders-page.html',
  styleUrl: './vendor-orders-page.css',
})
export class VendorOrdersPage {
  private readonly purchaseOrder = inject(PurchaseOrderService);
  private readonly vendorId = inject(SessionService).vendorId;
  protected readonly orders = computed(() =>
    this.purchaseOrder.purchaseOrdersByVendor(this.vendorId()),
  );
  protected readonly allowedSteps: PurchaseOrderStatus[] = ['accepted', 'declined', 'dispatched'];
}
