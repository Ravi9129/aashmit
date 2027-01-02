import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { toTeamOrder } from '@modules/orders/utils/to-order';
import { RunSheet, RunSheetAnswer } from '../models/run-sheet.model';

/** The parcels that are with each courier. */
@Injectable({ providedIn: 'root' })
export class RunSheetService {
  private readonly api = inject(ApiClient);
  private readonly teamOrder = inject(TeamOrderService);

  list(): ApiData<RunSheet[]> {
    return this.api.load<RunSheetAnswer[], RunSheet[]>(
      () => '/logistic/run-sheets',
      [],
      (sheets) => sheets.map((sheet) => ({ ...sheet, stops: sheet.stops.map(toTeamOrder) })),
    );
  }

  /** The courier leaves with every parcel of the list. */
  async start({ stops }: RunSheet): Promise<void> {
    for (const { order } of stops.filter(({ order }) => order.status === 'shipped')) {
      await this.teamOrder.move('delivery', order.id, { status: 'out-for-delivery' });
    }
  }
}
