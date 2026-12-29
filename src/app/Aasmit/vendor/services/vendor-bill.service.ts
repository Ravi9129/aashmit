import { computed, inject, Injectable } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { addDays } from '@shared/utils/dates';
import { PurchaseOrder } from '../models/purchase-order.model';
import { VendorBill, VendorBillDetails, VendorBillStatus } from '../models/vendor-bill.model';
import { receivedPieces } from '../utils/received-pieces';
import { PurchaseOrderService } from './purchase-order.service';
import { VendorBankService } from './vendor-bank.service';

/** Bills of vendors, from sending to payment. */
@Injectable({ providedIn: 'root' })
export class VendorBillService {
  private readonly purchaseOrder = inject(PurchaseOrderService);
  private readonly bank = inject(VendorBankService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<VendorBill>('vendor-bills', []);

  /** Newest first. */
  readonly bills = computed(() =>
    [...this.records.all()].sort((a, b) => b.sentOn.localeCompare(a.sentOn)),
  );

  billsByVendor(vendorId: string): VendorBill[] {
    return this.bills().filter((bill) => bill.vendorId === vendorId);
  }

  /** Purchase orders with good pieces and without a bill. A rejected bill can be sent again. */
  billable(vendorId: string): PurchaseOrder[] {
    const billed = new Set(
      this.billsByVendor(vendorId)
        .filter(({ status }) => status !== 'rejected')
        .map(({ purchaseOrderId }) => purchaseOrderId),
    );
    return this.purchaseOrder
      .purchaseOrdersByVendor(vendorId)
      .filter(
        (order) =>
          order.status === 'received' && receivedPieces(order) > 0 && !billed.has(order.id),
      );
  }

  amount({ goods, tax }: VendorBill): number {
    return goods + tax;
  }

  total(vendorId: string, status: VendorBillStatus): number {
    return this.billsByVendor(vendorId)
      .filter((bill) => bill.status === status)
      .reduce((sum, bill) => sum + this.amount(bill), 0);
  }

  isLate(bill: VendorBill, now = new Date()): boolean {
    return (bill.status === 'sent' || bill.status === 'approved') && now > new Date(bill.dueOn);
  }

  /** Returns what is wrong, or null when the bill was sent. */
  send(vendorId: string, details: VendorBillDetails): string | null {
    const order = this.billable(vendorId).find(({ id }) => id === details.purchaseOrderId);
    if (!order) return 'This purchase order cannot be billed.';
    const number = details.invoiceNumber.trim();
    const isUsed = this.billsByVendor(vendorId).some(
      ({ invoiceNumber, status }) => invoiceNumber === number && status !== 'rejected',
    );
    if (isUsed) return 'You have already used this invoice number.';
    const now = new Date().toISOString();
    this.records.save({
      ...details,
      id: createId('BILL'),
      vendorId,
      invoiceNumber: number,
      goods: receivedPieces(order) * order.unitCost,
      status: 'sent',
      sentOn: now,
      dueOn: addDays(now, this.settings().vendorPaymentDays).toISOString(),
    });
    return null;
  }

  approve(id: string): void {
    this.move(id, 'sent', { status: 'approved' });
  }

  reject(id: string, statusReason: string): void {
    this.move(id, 'sent', { status: 'rejected', statusReason });
  }

  canPay(bill: VendorBill): boolean {
    return bill.status === 'approved' && !!this.bank.accountOf(bill.vendorId)?.isVerified;
  }

  /** Records a bank transfer that was already made. It does not move money. */
  markPaid(id: string, reference: string): void {
    const bill = this.records.find(id);
    if (bill && this.canPay(bill)) {
      this.move(id, 'approved', { status: 'paid', reference, paidOn: new Date().toISOString() });
    }
  }

  private move(id: string, from: VendorBillStatus, changes: Partial<VendorBill>): void {
    if (this.records.find(id)?.status === from) this.records.update(id, changes);
  }
}
