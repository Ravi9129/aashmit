import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { BankAccountForm } from '@shared/components/bank-account-form/bank-account-form';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { Pager } from '@shared/components/pager/pager';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { BankDetails } from '@shared/models/bank-account.model';
import { PayoutService } from '../../services/payout.service';
import { SellerCompanyService } from '../../services/seller-company.service';
import { EarningsTable } from '../earnings-table/earnings-table';
import { PayoutHistory } from '../payout-history/payout-history';

@Component({
  selector: 'app-seller-payments-page',
  imports: [
    AmountRow,
    BankAccountForm,
    ConsolePage,
    EarningsTable,
    Pager,
    PayoutHistory,
    StatusBadge,
  ],
  templateUrl: './seller-payments-page.html',
  styleUrl: './seller-payments-page.css',
})
export class SellerPaymentsPage {
  private readonly payout = inject(PayoutService);
  private readonly company = inject(SellerCompanyService).company;

  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly isOwnStore = computed(() => !!this.company.value()?.isOwnStore);
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly totals = this.payout.amounts();
  protected readonly earnings = this.payout.earnings(this.page, this.pageSize);
  protected readonly payouts = this.payout.payouts();
  protected readonly account = this.payout.bankAccount();
  protected readonly action = new ApiAction();
  protected readonly bankAction = new ApiAction();
  protected readonly amounts = computed(() => {
    const { ready, onHold, requested, paid } = this.totals.value();
    return [
      { label: 'Ready', value: ready },
      { label: 'On hold', value: onHold },
      { label: 'Asked for', value: requested },
      { label: 'Paid', value: paid },
    ];
  });

  protected async request(): Promise<void> {
    await this.action.run(() => this.payout.request());
    this.totals.reload();
    this.earnings.reload();
    this.payouts.reload();
  }

  protected async saveAccount(details: BankDetails): Promise<void> {
    await this.bankAction.run(() => this.payout.saveBankAccount(details));
    this.account.reload();
  }
}
