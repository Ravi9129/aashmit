import { Component, computed, inject } from '@angular/core';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { OrderStatusId } from '@modules/orders/models/order.model';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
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
  private readonly returnRequest = inject(ReturnRequestService);

  protected readonly toShip = this.parcels('packed', 24);
  private readonly shipped = this.parcels('shipped', 1);
  private readonly outForDelivery = this.parcels('out-for-delivery', 1);
  protected readonly onTheWay = computed(
    () => this.shipped.value().total + this.outForDelivery.value().total,
  );
  protected readonly pickups = this.returnRequest.requests(
    () => 'delivery',
    () => ({ status: 'approved', pageSize: 1 }),
  );

  private parcels(status: OrderStatusId, pageSize: number) {
    return this.teamOrder.orders(
      () => 'delivery',
      () => ({ status, pageSize, isOldestFirst: true }),
    );
  }
}
