import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { VendorService } from '../../services/vendor.service';
import { PurchaseOrderTable } from '../purchase-order-table/purchase-order-table';

/** What waits for the vendor. */
@Component({
  selector: 'app-vendor-dashboard-page',
  imports: [ConsolePage, DecimalPipe, PurchaseOrderTable, StatTile],
  templateUrl: './vendor-dashboard-page.html',
  styleUrl: './vendor-dashboard-page.css',
})
export class VendorDashboardPage {
  private readonly purchaseOrder = inject(PurchaseOrderService);

  protected readonly summary = inject(VendorService).summary();
  private readonly sent = this.purchaseOrder.orders('/vendor', 'sent');
  private readonly accepted = this.purchaseOrder.orders('/vendor', 'accepted');
  protected readonly toDo = computed(() => [
    ...this.sent.value().items,
    ...this.accepted.value().items,
  ]);

  protected reload(): void {
    this.summary.reload();
    this.sent.reload();
    this.accepted.reload();
  }
}
