import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { Wallet } from '../models/wallet.model';

/** Money the signed-in shopper can spend in the store. */
@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly wallet = this.api.load<Wallet>(
    () => (this.customerId() ? { path: '/customer/wallet', query: { pageSize: 100 } } : undefined),
    { balance: 0, entries: { items: [], total: 0 } },
  );

  async redeem(code: string): Promise<void> {
    await this.api.send(this.api.post('/customer/gift-cards/redeem', { code }));
    this.wallet.reload();
  }
}
