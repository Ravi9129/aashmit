import { Component, computed, inject, signal } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { AmountRow } from '@shared/components/amount-row/amount-row';
import { BankAccountForm } from '@shared/components/bank-account-form/bank-account-form';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { BankDetails } from '@shared/models/bank-account.model';
import { SessionService } from '@users/core/services/session.service';
import { PayoutService } from '../../services/payout.service';
import { SellerBankService } from '../../services/seller-bank.service';
import { EarningsTable } from '../earnings-table/earnings-table';
import { PayoutHistory } from '../payout-history/payout-history';

/** Earnings, payment requests and the bank account of the signed-in seller. */

@Component({
  selector: 'app-seller-payments-page',
  imports: [AmountRow, BankAccountForm, ConsolePage, EarningsTable, PayoutHistory, StatusBadge],
  templateUrl: './seller-payments-page.html',
  styleUrl: './seller-payments-page.css',
})
export class SellerPaymentsPage {
  private readonly payout = inject(PayoutService);
  private readonly bank = inject(SellerBankService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly isOwnStore = computed(() => this.sellerId() === OWN_SELLER_ID);
  protected readonly earnings = computed(() => this.payout.earnings(this.sellerId()));
  protected readonly payouts = computed(() => this.payout.payoutsBySeller(this.sellerId()));
  protected readonly account = computed(() => this.bank.accountOf(this.sellerId()));
  protected readonly ready = computed(() => this.payout.total(this.sellerId(), 'ready'));
  protected readonly amounts = computed(() => [
    { label: 'Ready', value: this.ready() },
    { label: 'On hold', value: this.payout.total(this.sellerId(), 'on-hold') },
    { label: 'Asked for', value: this.payout.total(this.sellerId(), 'requested') },
    { label: 'Paid', value: this.payout.total(this.sellerId(), 'paid') },
  ]);
  protected readonly problem = signal<string | null>(null);

  protected request(): void {
    this.problem.set(this.payout.request(this.sellerId()));
  }

  protected saveAccount(details: BankDetails): void {
    this.bank.save(this.sellerId(), details);
    this.problem.set(null);
  }
}
