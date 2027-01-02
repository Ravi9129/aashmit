import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';

/** How much waits in a list of the master team. */
@Injectable({ providedIn: 'root' })
export class WaitingCountService {
  private readonly api = inject(ApiClient);

  count(path: string, status: string): ApiData<Page<unknown>> {
    return this.api.load<Page<unknown>>(() => ({ path, query: { status, pageSize: 1 } }), {
      items: [],
      total: 0,
    });
  }
}
