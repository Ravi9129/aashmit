import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { BankDetails, SavedBankAccount } from '@shared/models/bank-account.model';
import { EarningAmounts, Payout, SellerEarning } from '../models/payout.model';

/** Earnings, payment requests and the bank account of the signed-in seller. */
@Injectable({ providedIn: 'root' })
export class PayoutService {
  private readonly api = inject(ApiClient);

  amounts(): ApiData<EarningAmounts> {
    return this.api.load<EarningAmounts>(() => '/seller/earnings/amounts', {
      onHold: 0,
      ready: 0,
      requested: 0,
      paid: 0,
    });
  }

  earnings(page: () => number, pageSize: number): ApiData<Page<SellerEarning>> {
    return this.api.load<Page<SellerEarning>>(
      () => ({ path: '/seller/earnings', query: { page: page(), pageSize } }),
      { items: [], total: 0 },
    );
  }

  payouts(): ApiData<Page<Payout>> {
    return this.api.loadAll<Payout>(() => ({ path: '/seller/payouts' }));
  }

  /** Asks for everything that is ready. */
  async request(): Promise<void> {
    await this.api.send(this.api.post('/seller/payouts'));
  }

  bankAccount(): ApiData<SavedBankAccount | null> {
    return this.api.load<SavedBankAccount | null>(() => '/seller/bank-account', null);
  }

  async saveBankAccount(details: BankDetails): Promise<void> {
    await this.api.send(this.api.put('/seller/bank-account', details));
  }
}
