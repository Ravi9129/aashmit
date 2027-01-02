import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { TeamOrderAnswer } from '../models/order-answer.model';
import { OrderStep, TeamOrder } from '../models/team-order.model';
import { TeamScope } from '../models/team-scope.model';
import { toTeamOrder } from '../utils/to-order';

/** Each team has its own addresses, and the API shows it only its own orders. */
const AREAS: Record<TeamScope, string> = {
  own: '/seller/orders',
  delivery: '/logistic/shipments',
  all: '/master/orders',
};

const orderPath = (scope: TeamScope, orderNumber: string) =>
  `${AREAS[scope]}/${encodeURIComponent(orderNumber)}`;

/** Orders of the seller, the delivery team and the master team. */
@Injectable({ providedIn: 'root' })
export class TeamOrderService {
  private readonly api = inject(ApiClient);

  /** One page of the list. `undefined` loads nothing. */
  orders(scope: () => TeamScope, query: () => ApiQuery | undefined): ApiData<Page<TeamOrder>> {
    return this.api.load<Page<TeamOrderAnswer>, Page<TeamOrder>>(
      () => {
        const wanted = query();
        return wanted && { path: AREAS[scope()], query: wanted };
      },
      { items: [], total: 0 },
      ({ items, total }) => ({ items: items.map(toTeamOrder), total }),
    );
  }

  /** Every order that fits, for the download. */
  async all(scope: TeamScope, query: ApiQuery): Promise<TeamOrder[]> {
    const { items } = await this.api.send(this.api.all<TeamOrderAnswer>(AREAS[scope], query));
    return items.map(toTeamOrder);
  }

  order(scope: () => TeamScope, orderNumber: () => string): ApiData<TeamOrder | null> {
    return this.api.load<TeamOrderAnswer, TeamOrder | null>(
      () => orderPath(scope(), orderNumber()),
      null,
      toTeamOrder,
    );
  }

  async move(scope: TeamScope, orderNumber: string, step: OrderStep): Promise<TeamOrder> {
    return toTeamOrder(
      await this.api.send(
        this.api.post<TeamOrderAnswer>(`${orderPath(scope, orderNumber)}/next-step`, step),
      ),
    );
  }

  async cancel(scope: TeamScope, orderNumber: string, reason: string): Promise<TeamOrder> {
    return toTeamOrder(
      await this.api.send(
        this.api.post<TeamOrderAnswer>(`${orderPath(scope, orderNumber)}/cancel`, { reason }),
      ),
    );
  }

  /** Nobody took the parcel. After the last try the order goes back to the seller. */
  async saveFailedTry(
    scope: TeamScope,
    orderNumber: string,
    failedTryReasonId: number,
  ): Promise<TeamOrder> {
    return toTeamOrder(
      await this.api.send(
        this.api.post<TeamOrderAnswer>(`${orderPath(scope, orderNumber)}/failed-try`, {
          failedTryReasonId,
        }),
      ),
    );
  }
}
