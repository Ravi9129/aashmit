import { inject, Injectable } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { SAMPLE_PURCHASE_ORDERS } from '../data/vendors.data';
import {
  PurchaseOrder,
  PurchaseOrderDetails,
  PurchaseOrderStatus,
  StockReceipt,
} from '../models/purchase-order.model';

const NEXT: Record<PurchaseOrderStatus, readonly PurchaseOrderStatus[]> = {
  sent: ['accepted', 'declined'],
  accepted: ['dispatched'],
  declined: [],
  dispatched: ['received'],
  received: [],
};

@Injectable({ providedIn: 'root' })
export class PurchaseOrderService {
  private readonly listed = inject(ListedProductService);
  private readonly records = inject(LocalCollectionService).open<PurchaseOrder>(
    'purchase-orders',
    SAMPLE_PURCHASE_ORDERS,
  );

  readonly purchaseOrders = this.records.all;

  purchaseOrdersByVendor(vendorId: string): PurchaseOrder[] {
    return this.purchaseOrders().filter((order) => order.vendorId === vendorId);
  }

  create(details: PurchaseOrderDetails): void {
    this.records.save({
      ...details,
      id: createId('PO'),
      status: 'sent',
      createdOn: new Date().toISOString(),
    });
  }

  canMove(order: PurchaseOrder, status: PurchaseOrderStatus): boolean {
    return NEXT[order.status].includes(status);
  }

  setStatus(id: string, status: PurchaseOrderStatus, statusReason?: string): void {
    const order = this.records.find(id);
    if (!order || !this.canMove(order, status)) return;
    if (status === 'received') {
      this.receive(id, { goodPieces: order.quantity, damagedPieces: 0, note: '' });
      return;
    }
    this.records.update(id, {
      status,
      statusReason,
      ...(status === 'dispatched' && { dispatchedOn: new Date().toISOString() }),
    });
  }

  /** Counts a delivery. The good pieces are added to the stock of the product. */
  receive(id: string, receipt: StockReceipt): void {
    const order = this.records.find(id);
    if (!order || !this.canMove(order, 'received')) return;
    this.records.update(id, { status: 'received', receivedOn: new Date().toISOString(), receipt });
    this.listed.changeStock(order.productId, order.variantId, receipt.goodPieces);
  }
}
