import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { VENDOR_BILL_STATUS_LABELS } from '../../data/vendor-bill-status.data';
import { VendorBill } from '../../models/vendor-bill.model';
import { VendorBankService } from '../../services/vendor-bank.service';
import { VendorBillService } from '../../services/vendor-bill.service';
import { VendorService } from '../../services/vendor.service';

/** Bills with their status. Buttons are shown only to the master team. */

@Component({
  selector: 'app-vendor-bill-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, ReferenceForm, StatusBadge],
  templateUrl: './vendor-bill-table.html',
  styleUrl: './vendor-bill-table.css',
})
export class VendorBillTable {
  private readonly vendorBill = inject(VendorBillService);
  private readonly vendor = inject(VendorService);
  private readonly bank = inject(VendorBankService);
  readonly bills = input.required<readonly VendorBill[]>();
  readonly mayDecide = input(false);
  protected readonly labels = VENDOR_BILL_STATUS_LABELS;
  protected readonly rejectingId = signal<string | null>(null);

  protected readonly rows = computed(() =>
    this.bills().map((bill) => ({
      bill,
      vendorName: this.vendor.vendorById(bill.vendorId)?.name ?? '',
      amount: this.vendorBill.amount(bill),
      isLate: this.vendorBill.isLate(bill),
      canPay: this.vendorBill.canPay(bill),
      account: this.bank.accountOf(bill.vendorId),
    })),
  );

  protected approve(id: string): void {
    this.vendorBill.approve(id);
  }

  protected reject(reason: string): void {
    this.vendorBill.reject(this.rejectingId()!, reason);
    this.rejectingId.set(null);
  }

  protected pay(id: string, reference: string): void {
    this.vendorBill.markPaid(id, reference);
  }
}
