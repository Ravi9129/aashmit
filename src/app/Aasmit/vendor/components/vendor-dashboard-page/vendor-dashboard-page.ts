import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { SessionService } from '@users/core/services/session.service';
import { PurchaseOrderStatus } from '../../models/purchase-order.model';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { VendorBillService } from '../../services/vendor-bill.service';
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
  private readonly vendorBill = inject(VendorBillService);
  private readonly vendorId = inject(SessionService).vendorId;

  private readonly orders = computed(() =>
    this.purchaseOrder.purchaseOrdersByVendor(this.vendorId()),
  );
  protected readonly toDo = computed(() =>
    this.orders().filter(({ status }) => status === 'sent' || status === 'accepted'),
  );
  protected readonly toAnswer = computed(
    () => this.orders().filter(({ status }) => status === 'sent').length,
  );
  protected readonly toSend = computed(
    () => this.orders().filter(({ status }) => status === 'accepted').length,
  );
  protected readonly late = computed(() => {
    const today = new Date().toISOString().slice(0, 10);
    return this.toDo().filter(({ neededBy }) => neededBy.slice(0, 10) < today).length;
  });
  protected readonly toBill = computed(() => this.vendorBill.billable(this.vendorId()).length);
  protected readonly unpaid = computed(
    () =>
      this.vendorBill.total(this.vendorId(), 'sent') +
      this.vendorBill.total(this.vendorId(), 'approved'),
  );
  protected readonly allowedSteps: PurchaseOrderStatus[] = ['accepted', 'declined', 'dispatched'];
}
