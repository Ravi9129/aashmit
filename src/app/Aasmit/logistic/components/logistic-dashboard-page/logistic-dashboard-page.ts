import { Component, computed, inject } from '@angular/core';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';

@Component({
  selector: 'app-logistic-dashboard-page',
  imports: [ConsolePage, OrderTable, StatTile],
  templateUrl: './logistic-dashboard-page.html',
  styleUrl: './logistic-dashboard-page.css',
})
export class LogisticDashboardPage {
  private readonly teamOrder = inject(TeamOrderService);
  private readonly orders = computed(() => this.teamOrder.orders('delivery'));
  protected readonly toShip = computed(() =>
    this.orders().filter(({ status }) => status === 'packed'),
  );
  protected readonly onTheWay = computed(
    () =>
      this.orders().filter(({ status }) => status === 'shipped' || status === 'out-for-delivery')
        .length,
  );
  protected readonly pickups = computed(
    () => this.teamOrder.returns('delivery').filter(({ status }) => status === 'approved').length,
  );
}
