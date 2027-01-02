import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { optionLabel } from '@shared/utils/product-variants';
import { PURCHASE_ORDER_STATUS_LABELS } from '../../data/purchase-order-status.data';
import {
  PurchaseOrder,
  PurchaseOrderStatus,
  StockReceipt,
} from '../../models/purchase-order.model';
import { PurchaseArea, PurchaseOrderService } from '../../services/purchase-order.service';
import { ReceiveStockForm } from '../receive-stock-form/receive-stock-form';

/** Steps each side can take. The API checks them again. */
const STEPS: Record<PurchaseArea, Partial<Record<PurchaseOrderStatus, PurchaseOrderStatus[]>>> = {
  '/vendor': { sent: ['accepted', 'declined'], accepted: ['dispatched'] },
  '/master': { dispatched: ['received'] },
};

@Component({
  selector: 'app-purchase-order-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, ReceiveStockForm, StatusBadge],
  templateUrl: './purchase-order-table.html',
  styleUrl: './purchase-order-table.css',
})
export class PurchaseOrderTable {
  private readonly purchaseOrder = inject(PurchaseOrderService);

  readonly orders = input.required<readonly PurchaseOrder[]>();
  readonly area = input.required<PurchaseArea>();
  /** After a step. */
  readonly changed = output<void>();

  protected readonly action = new ApiAction();
  protected readonly labels = PURCHASE_ORDER_STATUS_LABELS;
  protected readonly decliningId = signal<number | null>(null);
  protected readonly receivingId = signal<number | null>(null);
  protected readonly receivingOrder = computed(() =>
    this.orders().find(({ purchaseOrderId }) => purchaseOrderId === this.receivingId()),
  );
  protected readonly buttons: { status: PurchaseOrderStatus; label: string }[] = [
    { status: 'accepted', label: 'Accept' },
    { status: 'dispatched', label: 'Mark as sent' },
    { status: 'received', label: 'Mark as received' },
  ];

  protected optionOf({ color, size }: PurchaseOrder): string {
    return optionLabel({ color, size: size ?? undefined });
  }

  protected can(order: PurchaseOrder, status: PurchaseOrderStatus): boolean {
    return !!STEPS[this.area()][order.status]?.includes(status);
  }

  protected async move(id: number, status: PurchaseOrderStatus): Promise<void> {
    // The pieces are counted first.
    if (status === 'received') {
      this.receivingId.set(id);
      return;
    }
    await this.save(() => this.purchaseOrder.move(this.area(), id, status));
  }

  protected async receive(receipt: StockReceipt): Promise<void> {
    await this.save(() => this.purchaseOrder.receive(this.receivingId()!, receipt));
  }

  protected async decline(reason: string): Promise<void> {
    await this.save(() =>
      this.purchaseOrder.move(this.area(), this.decliningId()!, 'declined', reason),
    );
    this.decliningId.set(null);
  }

  private async save(work: () => Promise<void>): Promise<void> {
    if (!(await this.action.run(work))) return;
    this.receivingId.set(null);
    this.changed.emit();
  }
}
