import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { SellerBalance, TeamPayout } from '@seller/models/payout.model';

/** Payment requests of sellers. The bank transfer itself happens outside the store. */
@Injectable({ providedIn: 'root' })
export class SellerPayoutService {
  private readonly api = inject(ApiClient);

  requests(): ApiData<Page<TeamPayout>> {
    return this.api.loadAll<TeamPayout>(() => ({ path: '/master/payouts' }));
  }

  balances(): ApiData<Page<SellerBalance>> {
    return this.api.loadAll<SellerBalance>(() => ({ path: '/master/payouts/sellers' }));
  }

  async markPaid(payoutId: number, reference: string): Promise<void> {
    await this.api.send(this.api.post(`/master/payouts/${payoutId}/mark-paid`, { reference }));
  }

  async reject(payoutId: number, reason: string): Promise<void> {
    await this.api.send(this.api.post(`/master/payouts/${payoutId}/reject`, { reason }));
  }

  async verifyBankAccount(sellerId: number, changedAt: string): Promise<void> {
    await this.api.send(
      this.api.post(`/master/payouts/sellers/${sellerId}/verify-bank-account`, { changedAt }),
    );
  }
}
