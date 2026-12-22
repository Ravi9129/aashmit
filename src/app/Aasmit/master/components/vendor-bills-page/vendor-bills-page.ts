import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { VendorBillTable } from '@vendor/components/vendor-bill-table/vendor-bill-table';
import { VendorBankService } from '@vendor/services/vendor-bank.service';
import { VendorBillService } from '@vendor/services/vendor-bill.service';
import { VendorService } from '@vendor/services/vendor.service';

/** Bills of vendors and their bank accounts. */

@Component({
  selector: 'app-vendor-bills-page',
  imports: [ConsolePage, StatusBadge, VendorBillTable],
  templateUrl: './vendor-bills-page.html',
  styleUrl: './vendor-bills-page.css',
})
export class VendorBillsPage {
  private readonly vendorBill = inject(VendorBillService);
  private readonly vendor = inject(VendorService);
  private readonly bank = inject(VendorBankService);
  protected readonly bills = this.vendorBill.bills;
  protected readonly accounts = computed(() =>
    this.vendor.vendors().map((vendor) => ({ vendor, account: this.bank.accountOf(vendor.id) })),
  );

  protected verify(vendorId: string): void {
    this.bank.verify(vendorId);
  }
}
