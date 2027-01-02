import { inject, Injectable } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { toOrderCsv } from '../utils/order-csv';

/** Every order that fits the filter, as a file for Excel or Google Sheets. */
@Injectable({ providedIn: 'root' })
export class OrderExportService {
  private readonly teamOrder = inject(TeamOrderService);

  async toCsv(scope: TeamScope, filter: ApiQuery): Promise<string> {
    const orders = await this.teamOrder.all(scope, filter);
    return toOrderCsv(orders.map(({ order }) => order));
  }
}
