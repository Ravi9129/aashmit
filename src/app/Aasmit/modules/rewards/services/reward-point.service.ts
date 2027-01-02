import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { Points } from '../models/points.model';

/** Reward points of the signed-in shopper. */
@Injectable({ providedIn: 'root' })
export class RewardPointService {
  private readonly customerId = inject(SessionService).customerId;

  readonly points = inject(ApiClient).load<Points>(
    () => (this.customerId() ? { path: '/customer/points', query: { pageSize: 100 } } : undefined),
    { balance: 0, percent: 0, entries: { items: [], total: 0 } },
  );
}
