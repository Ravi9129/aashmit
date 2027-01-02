import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { SessionService } from '@users/core/services/session.service';
import { Membership } from '../models/membership-level.model';

/** The level of the signed-in shopper. */
@Injectable({ providedIn: 'root' })
export class MembershipService {
  private readonly customerId = inject(SessionService).customerId;

  readonly membership = inject(ApiClient).load<Membership, Membership | null>(
    () => (this.customerId() ? '/customer/membership' : undefined),
    null,
  );
}
