import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReasonDialog } from '@shared/components/reason-dialog/reason-dialog';
import { ReferenceForm } from '@shared/components/reference-form/reference-form';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { VENDOR_BILL_STATUS_LABELS } from '../../data/vendor-bill-status.data';
import { VendorBill } from '../../models/vendor-bill.model';

@Component({
  selector: 'app-vendor-bill-table',
  imports: [DatePipe, DecimalPipe, EmptyState, ReasonDialog, ReferenceForm, StatusBadge],
  templateUrl: './vendor-bill-table.html',
  styleUrl: './vendor-bill-table.css',
})
export class VendorBillTable {
  readonly bills = input.required<readonly VendorBill[]>();
  readonly mayDecide = input(false);
  /** Number of the bill. */
  readonly approved = output<number>();
  readonly rejected = output<{ vendorBillId: number; reason: string }>();
  readonly paid = output<{ vendorBillId: number; reference: string }>();

  protected readonly labels = VENDOR_BILL_STATUS_LABELS;
  protected readonly rejectingId = signal<number | null>(null);

  protected reject(reason: string): void {
    this.rejected.emit({ vendorBillId: this.rejectingId()!, reason });
    this.rejectingId.set(null);
  }
}
