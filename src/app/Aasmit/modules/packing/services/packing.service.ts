import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { TeamOrder } from '@modules/orders/models/team-order.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { PickItem } from '../models/pick-item.model';

/** Orders the seller still has to confirm or pack. */
@Injectable({ providedIn: 'root' })
export class PackingService {
  private readonly api = inject(ApiClient);
  private readonly teamOrder = inject(TeamOrderService);

  /** The oldest hundred, because the oldest is due first. The next ones follow. */
  orders(status: 'placed' | 'confirmed'): ApiData<Page<TeamOrder>> {
    return this.teamOrder.orders(
      () => 'own',
      () => ({ status, isOldestFirst: true, pageSize: 100 }),
    );
  }

  /** What to take from the shelf for all confirmed orders. */
  pickItems(): ApiData<PickItem[]> {
    return this.api.load<PickItem[]>(() => '/seller/orders/pick-list', []);
  }

  /** Moves the orders one after the other. It stops at the first one that the API refuses. */
  async move(orderNumbers: readonly string[], status: 'confirmed' | 'packed'): Promise<void> {
    for (const orderNumber of orderNumbers) {
      await this.teamOrder.move('own', orderNumber, { status });
    }
  }
}
