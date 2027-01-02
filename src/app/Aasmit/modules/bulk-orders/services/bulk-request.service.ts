import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { BulkRequest, BulkRequestDetails, BulkRequestStatus } from '../models/bulk-request.model';

const PATH = '/master/bulk-requests';

/** Smaller orders go through the bag. */
export const MINIMUM_BULK_PIECES = 20;

@Injectable({ providedIn: 'root' })
export class BulkRequestService {
  private readonly api = inject(ApiClient);

  send({ email, neededBy, ...details }: BulkRequestDetails): Promise<void> {
    const body = { ...details, email: email || null, neededBy: neededBy || null };
    return this.api.send(this.api.post('/store/bulk-requests', body));
  }

  /** Newest first, for the master team. */
  list(): ApiData<Page<BulkRequest>> {
    return this.api.loadAll<BulkRequest>(() => ({ path: PATH }));
  }

  setStatus(bulkRequestId: number, status: BulkRequestStatus): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${bulkRequestId}/status`, { status }));
  }
}
