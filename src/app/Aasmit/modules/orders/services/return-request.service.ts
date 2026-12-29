import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { addDays } from '@shared/utils/dates';
import { Order } from '../models/order.model';
import { ReturnRequest, ReturnStatusId } from '../models/return-request.model';
import { OrderService } from './order.service';

const NEXT: Record<ReturnStatusId, readonly ReturnStatusId[]> = {
  requested: ['approved', 'rejected'],
  approved: ['picked-up'],
  rejected: [],
  'picked-up': ['completed'],
  completed: [],
};

@Injectable({ providedIn: 'root' })
export class ReturnRequestService {
  private readonly order = inject(OrderService);
  private readonly listed = inject(ListedProductService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<ReturnRequest>('returns', []);

  /** Newest first. */
  readonly requests = computed(() =>
    [...this.records.all()].sort((a, b) => b.requestedOn.localeCompare(a.requestedOn)),
  );

  requestsBySeller(sellerId: string): ReturnRequest[] {
    return this.requests().filter((request) => request.sellerId === sellerId);
  }

  requestByOrder(orderId: string): ReturnRequest | undefined {
    return this.requests().find((request) => request.orderId === orderId);
  }

  /** Pieces of an order line whose money went back to the shopper. */
  refundedPieces(
    orderId: string,
    { productId, variantId }: { productId: string; variantId: string },
  ): number {
    const request = this.requestByOrder(orderId);
    if (request?.status !== 'completed' || request.resolution !== 'refund') return 0;
    const line = request.lines.find(
      (item) => item.productId === productId && item.variantId === variantId,
    );
    return line?.quantity ?? 0;
  }

  /** Last day for a return, or undefined when the order was not delivered. */
  returnableUntil(order: Order): Date | undefined {
    const deliveredOn = this.order.deliveredOn(order);
    return deliveredOn ? addDays(deliveredOn, this.settings().returnWindowDays) : undefined;
  }

  canRequest(order: Order, now = new Date()): boolean {
    const until = this.returnableUntil(order);
    return !!until && now <= until && !this.requestByOrder(order.id);
  }

  request(
    order: Order,
    details: Pick<ReturnRequest, 'lines' | 'reason' | 'note' | 'resolution'>,
  ): void {
    if (!this.canRequest(order) || !details.lines.length) return;
    if (details.resolution === 'exchange' && details.lines.some(({ exchange }) => !exchange)) {
      return;
    }
    const refundAmount = details.lines.reduce((sum, { productId, variantId, quantity }) => {
      const line = order.lines.find(
        (item) => item.productId === productId && item.variantId === variantId,
      );
      return sum + (line ? this.order.paidFor(line, Math.min(quantity, line.quantity)) : 0);
    }, 0);
    this.records.save({
      ...details,
      id: createId('RET'),
      orderId: order.id,
      customerId: order.customerId,
      sellerId: order.sellerId,
      refundAmount: details.resolution === 'refund' ? refundAmount : 0,
      status: 'requested',
      requestedOn: new Date().toISOString(),
    });
  }

  canMove(request: ReturnRequest, status: ReturnStatusId): boolean {
    return NEXT[request.status].includes(status);
  }

  setStatus(id: string, status: ReturnStatusId, statusReason?: string): void {
    const request = this.records.find(id);
    if (request && this.canMove(request, status)) {
      if (status === 'approved') this.takeNewPieces(request);
      this.records.update(id, { status, statusReason, statusOn: new Date().toISOString() });
    }
  }

  /** Keeps the pieces that will be sent instead, so nobody else can buy them. */
  private takeNewPieces({ resolution, lines }: ReturnRequest): void {
    if (resolution === 'refund') return;
    lines.forEach(({ productId, variantId, exchange, quantity }) =>
      this.listed.changeStock(productId, exchange?.variantId ?? variantId, -quantity),
    );
  }
}
