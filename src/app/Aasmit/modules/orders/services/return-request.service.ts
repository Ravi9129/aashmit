import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { TeamReturnAnswer } from '../models/order-answer.model';
import { ReturnStep, TeamReturn } from '../models/team-return.model';
import { TeamScope } from '../models/team-scope.model';
import { toTeamReturn } from '../utils/to-order';

const AREAS: Record<TeamScope, string> = {
  own: '/seller/returns',
  delivery: '/logistic/pickups',
  all: '/master/returns',
};

/** Returns of the seller, the delivery team and the master team. */
@Injectable({ providedIn: 'root' })
export class ReturnRequestService {
  private readonly api = inject(ApiClient);

  requests(scope: () => TeamScope, query: () => ApiQuery | undefined): ApiData<Page<TeamReturn>> {
    return this.api.load<Page<TeamReturnAnswer>, Page<TeamReturn>>(
      () => {
        const wanted = query();
        return wanted && { path: AREAS[scope()], query: wanted };
      },
      { items: [], total: 0 },
      ({ items, total }) => ({ items: items.map(toTeamReturn), total }),
    );
  }

  async move(scope: TeamScope, id: string, step: ReturnStep): Promise<void> {
    await this.api.send(this.api.post(`${AREAS[scope]}/${id}/next-step`, step));
  }
}
