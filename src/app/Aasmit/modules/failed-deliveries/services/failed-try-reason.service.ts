import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamScope } from '@modules/orders/models/team-scope.model';

export interface FailedTryReason {
  failedTryReasonId: number;
  text: string;
}

/** Why a parcel could not be handed over. The list is kept in the API. */
@Injectable({ providedIn: 'root' })
export class FailedTryReasonService {
  private readonly api = inject(ApiClient);

  list(scope: () => TeamScope): ApiData<FailedTryReason[]> {
    return this.api.load<FailedTryReason[]>(
      () => (scope() === 'all' ? '/master' : '/logistic') + '/failed-try-reasons',
      [],
    );
  }
}
