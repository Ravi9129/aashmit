import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Page } from '@shared/api/models/page.model';
import { RefundAmounts, TeamRefund } from '@users/models/refund.model';

/** Money that goes back to shoppers, for the master team. */
@Injectable({ providedIn: 'root' })
export class TeamRefundService {
  private readonly api = inject(ApiClient);

  refunds(page: () => number, pageSize: number): ApiData<Page<TeamRefund>> {
    return this.api.load<Page<TeamRefund>>(
      () => ({ path: '/master/refunds', query: { page: page(), pageSize } }),
      { items: [], total: 0 },
    );
  }

  amounts(): ApiData<RefundAmounts> {
    return this.api.load<RefundAmounts>(() => '/master/refunds/amounts', {
      due: 0,
      needsAccount: 0,
      sending: 0,
      paid: 0,
    });
  }

  /** Sends an online payment back through the payment company. This moves money. */
  async send(refundId: number): Promise<void> {
    await this.api.send(this.api.post(`/master/refunds/${refundId}/send`));
  }

  /** Records a refund that was already sent by hand. */
  async markPaid(refundId: number, reference: string): Promise<void> {
    await this.api.send(this.api.post(`/master/refunds/${refundId}/mark-paid`, { reference }));
  }
}
