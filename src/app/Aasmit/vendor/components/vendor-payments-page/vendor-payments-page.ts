import { Component, computed, inject } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { BankAccountForm } from '@shared/components/bank-account-form/bank-account-form';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { BankDetails } from '@shared/models/bank-account.model';
import { VendorBillDetails } from '../../models/vendor-bill.model';
import { VendorBillService } from '../../services/vendor-bill.service';
import { VendorService } from '../../services/vendor.service';
import { VendorBillForm } from '../vendor-bill-form/vendor-bill-form';
import { VendorBillTable } from '../vendor-bill-table/vendor-bill-table';

@Component({
  selector: 'app-vendor-payments-page',
  imports: [AmountRow, BankAccountForm, ConsolePage, StatusBadge, VendorBillForm, VendorBillTable],
  templateUrl: './vendor-payments-page.html',
  styleUrl: './vendor-payments-page.css',
})
export class VendorPaymentsPage {
  private readonly vendorBill = inject(VendorBillService);
  private readonly vendor = inject(VendorService);

  protected readonly summary = this.vendor.summary();
  protected readonly bills = this.vendorBill.bills('/vendor/bills');
  protected readonly billable = this.vendorBill.billable();
  protected readonly account = this.vendor.bankAccount();
  protected readonly action = new ApiAction();
  protected readonly bankAction = new ApiAction();
  protected readonly amounts = computed(() => {
    const { waitingForCheck, approved, paid } = this.summary.value();
    return [
      { label: 'Waiting for check', value: waitingForCheck },
      { label: 'Approved, to be paid', value: approved },
      { label: 'Paid', value: paid },
    ];
  });

  protected async send(details: VendorBillDetails): Promise<void> {
    await this.action.run(() => this.vendorBill.send(details));
    this.summary.reload();
    this.bills.reload();
    this.billable.reload();
  }

  protected async saveAccount(details: BankDetails): Promise<void> {
    await this.bankAction.run(() => this.vendor.saveBankAccount(details));
    this.account.reload();
  }
}
