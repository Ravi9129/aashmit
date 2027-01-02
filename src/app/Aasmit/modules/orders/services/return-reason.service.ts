import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';

/** Why products come back. The list is kept in the API. */
@Injectable({ providedIn: 'root' })
export class ReturnReasonService {
  readonly reasons = inject(ApiClient).load<{ returnReasonId: number; text: string }[]>(
    () => '/store/return-reasons',
    [],
  );
}
