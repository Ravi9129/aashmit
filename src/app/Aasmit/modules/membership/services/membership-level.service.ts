import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { MembershipLevel } from '../models/membership-level.model';

const PATH = '/master/membership-levels';

/** The master team sets when a level starts and what it gives. */
@Injectable({ providedIn: 'root' })
export class MembershipLevelService {
  private readonly api = inject(ApiClient);

  list(): ApiData<MembershipLevel[]> {
    return this.api.load<MembershipLevel[]>(() => PATH, []);
  }

  change({ membershipLevelId, spentFrom, extraPercent }: MembershipLevel): Promise<void> {
    return this.api.send(this.api.put(`${PATH}/${membershipLevelId}`, { spentFrom, extraPercent }));
  }
}
