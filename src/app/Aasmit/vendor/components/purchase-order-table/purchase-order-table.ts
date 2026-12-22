import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { ListedProductService } from '@modules/products/services/listed-product.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { optionLabel } from '@shared/utils/product-variants';
import { PURCHASE_ORDER_STATUS_LABELS } from '../../data/purchase-order-status.data';
import { PurchaseOrder, PurchaseOrderStatus } from '../../models/purchase-order.model';
import { PurchaseOrderService } from '../../services/purchase-order.service';
import { VendorService } from '../../services/vendor.service';

/** Purchase orders with the steps of the current area. */

@Component({
  selector: 'app-purchase-order-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, StatusBadge],
  templateUrl: './purchase-order-table.html',
  styleUrl: './purchase-order-table.css',
})
export class PurchaseOrderTable {
  private readonly purchaseOrder = inject(PurchaseOrderService);
  private readonly listed = inject(ListedProductService);
  private readonly vendor = inject(VendorService);

  readonly orders = input.required<readonly PurchaseOrder[]>();
  readonly allowedSteps = input.required<readonly PurchaseOrderStatus[]>();

  protected readonly decliningId = signal<string | null>(null);
  protected readonly buttons: { status: PurchaseOrderStatus; label: string }[] = [
    { status: 'accepted', label: 'Accept' },
    { status: 'dispatched', label: 'Mark as sent' },
    { status: 'received', label: 'Mark as received' },
  ];
  protected readonly rows = computed(() =>
    this.orders().map((order) => {
      const product = this.listed.productById(order.productId);
      const variant = product?.variants.find(({ id }) => id === order.variantId);
      return {
        order,
        vendorName: this.vendor.vendorById(order.vendorId)?.name ?? '',
        productName: product?.name ?? order.productId,
        option: variant ? optionLabel(variant) : '',
        status: PURCHASE_ORDER_STATUS_LABELS[order.status],
      };
    }),
  );

  protected can(order: PurchaseOrder, status: PurchaseOrderStatus): boolean {
    return this.allowedSteps().includes(status) && this.purchaseOrder.canMove(order, status);
  }

  protected move(id: string, status: PurchaseOrderStatus): void {
    this.purchaseOrder.setStatus(id, status);
  }

  protected decline(reason: string): void {
    this.purchaseOrder.setStatus(this.decliningId()!, 'declined', reason);
    this.decliningId.set(null);
  }
}
