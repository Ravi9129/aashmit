import { computed, inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '../core/services/session.service';
import { CustomerRefund } from '../models/customer-refund.model';

const ACCOUNT_PATH = '/customer/refund-account';

/** Money that comes back to the signed-in shopper, and where to send it. */
@Injectable({ providedIn: 'root' })
export class CustomerRefundService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;

  readonly refunds = this.api.load<CustomerRefund[]>(
    () => (this.customerId() ? '/customer/refunds' : undefined),
    [],
  );
  private readonly account = this.api.load<{ upiId: string } | null>(
    () => (this.customerId() ? ACCOUNT_PATH : undefined),
    null,
  );
  readonly upiId = computed(() => this.account.value()?.upiId ?? '');

  async saveUpiId(upiId: string): Promise<void> {
    await this.api.send(this.api.put(ACCOUNT_PATH, { upiId }));
    this.account.reload();
    this.refunds.reload();
  }
}
