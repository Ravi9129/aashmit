import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { PurchaseOrderTable } from '../purchase-order-table/purchase-order-table';

@Component({
  selector: 'app-vendor-orders-page',
  imports: [ConsolePage, PurchaseOrderTable],
  templateUrl: './vendor-orders-page.html',
  styleUrl: './vendor-orders-page.css',
})
export class VendorOrdersPage {
  protected readonly orders = inject(PurchaseOrderService).orders('/vendor');
}
