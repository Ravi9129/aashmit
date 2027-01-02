import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TokenService } from '@shared/api/services/token.service';

/** Everything the store keeps about a shopper: download it, or close the account. */
@Injectable({ providedIn: 'root' })
export class AccountDataService {
  private readonly api = inject(ApiClient);
  private readonly tokens = inject(TokenService);

  /** The data as readable text. The password is never part of it. */
  async export(): Promise<string> {
    const data = await this.api.send(this.api.get<object>('/customer/account/data'));
    return JSON.stringify(data, null, 2);
  }

  /** Fails with the reason while orders or money are still open. */
  async close(password: string): Promise<void> {
    await this.api.send(this.api.post('/customer/account/close', { password }));
    this.tokens.remove('customer');
  }
}
