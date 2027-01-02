import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { Activity } from '../models/activity.model';

/** What the master team changed. The API writes it down by itself. */
@Injectable({ providedIn: 'root' })
export class ActivityLogService {
  private readonly api = inject(ApiClient);

  /** Parts of the store with at least one change. */
  areas(): ApiData<string[]> {
    return this.api.load<string[]>(() => '/master/activity/areas', []);
  }

  activities(query: () => ApiQuery): ApiData<Page<Activity>> {
    return this.api.load<Page<Activity>>(() => ({ path: '/master/activity', query: query() }), {
      items: [],
      total: 0,
    });
  }
}
