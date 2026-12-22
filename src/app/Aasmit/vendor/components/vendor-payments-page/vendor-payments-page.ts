import { Component, computed, inject, signal } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { BankAccountForm } from '@shared/components/bank-account-form/bank-account-form';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { BankDetails } from '@shared/models/bank-account.model';
import { SessionService } from '@users/core/services/session.service';
import { VendorBillDetails } from '../../models/vendor-bill.model';
import { VendorBankService } from '../../services/vendor-bank.service';
import { VendorBillService } from '../../services/vendor-bill.service';
import { VendorBillForm } from '../vendor-bill-form/vendor-bill-form';
import { VendorBillTable } from '../vendor-bill-table/vendor-bill-table';

/** Bills, money still to come and the bank account of the signed-in vendor. */

@Component({
  selector: 'app-vendor-payments-page',
  imports: [AmountRow, BankAccountForm, ConsolePage, StatusBadge, VendorBillForm, VendorBillTable],
  templateUrl: './vendor-payments-page.html',
  styleUrl: './vendor-payments-page.css',
})
export class VendorPaymentsPage {
  private readonly vendorBill = inject(VendorBillService);
  private readonly bank = inject(VendorBankService);
  private readonly vendorId = inject(SessionService).vendorId;
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly bills = computed(() => this.vendorBill.billsByVendor(this.vendorId()));
  protected readonly billable = computed(() => this.vendorBill.billable(this.vendorId()));
  protected readonly account = computed(() => this.bank.accountOf(this.vendorId()));
  protected readonly amounts = computed(() => [
    { label: 'Waiting for check', value: this.vendorBill.total(this.vendorId(), 'sent') },
    { label: 'Approved, to be paid', value: this.vendorBill.total(this.vendorId(), 'approved') },
    { label: 'Paid', value: this.vendorBill.total(this.vendorId(), 'paid') },
  ]);
  protected readonly problem = signal<string | null>(null);

  protected send(details: VendorBillDetails): void {
    this.problem.set(this.vendorBill.send(this.vendorId(), details));
  }

  protected saveAccount(details: BankDetails): void {
    this.bank.save(this.vendorId(), details);
  }
}
