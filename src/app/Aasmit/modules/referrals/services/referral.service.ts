import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { Invites } from '../models/referral.model';

/** Refer a friend. Both get the amount when the first order of the friend is kept. */
@Injectable({ providedIn: 'root' })
export class ReferralService {
  private readonly customerId = inject(SessionService).customerId;

  readonly invites = inject(ApiClient).load<Invites>(
    () => (this.customerId() ? '/customer/invites' : undefined),
    { code: '', amount: 0, rewards: [] },
  );
}
