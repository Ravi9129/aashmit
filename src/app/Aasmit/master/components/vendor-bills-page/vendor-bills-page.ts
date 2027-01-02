import { Component, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { VendorBillTable } from '@vendor/components/vendor-bill-table/vendor-bill-table';
import { VendorBankAccount } from '@vendor/models/vendor-bill.model';
import { VendorBillService } from '@vendor/services/vendor-bill.service';

@Component({
  selector: 'app-vendor-bills-page',
  imports: [ConsolePage, StatusBadge, VendorBillTable],
  templateUrl: './vendor-bills-page.html',
  styleUrl: './vendor-bills-page.css',
})
export class VendorBillsPage {
  private readonly vendorBill = inject(VendorBillService);

  protected readonly bills = this.vendorBill.bills('/master/vendor-bills');
  protected readonly accounts = this.vendorBill.bankAccounts();
  protected readonly action = new ApiAction();

  protected approve(vendorBillId: number): Promise<void> {
    return this.save(() => this.vendorBill.approve(vendorBillId));
  }

  protected reject(vendorBillId: number, reason: string): Promise<void> {
    return this.save(() => this.vendorBill.reject(vendorBillId, reason));
  }

  protected pay(vendorBillId: number, reference: string): Promise<void> {
    return this.save(() => this.vendorBill.markPaid(vendorBillId, reference));
  }

  protected verify(account: VendorBankAccount): Promise<void> {
    return this.save(() => this.vendorBill.verifyBankAccount(account));
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.bills.reload();
    this.accounts.reload();
  }
}
