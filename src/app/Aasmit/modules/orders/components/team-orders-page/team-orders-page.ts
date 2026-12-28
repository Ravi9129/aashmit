import { Component, computed, inject, input } from '@angular/core';
import { OrderExportButton } from '@modules/order-export/components/order-export-button/order-export-button';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';
import { OrderList } from '../order-list/order-list';

/** Order list of the seller, logistic and master areas. The inputs come from the route data. */

@Component({
  selector: 'app-team-orders-page',
  imports: [ConsolePage, OrderExportButton, OrderList],
  templateUrl: './team-orders-page.html',
  styleUrl: './team-orders-page.css',
})
export class TeamOrdersPage {
  private readonly teamOrder = inject(TeamOrderService);
  readonly heading = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  protected readonly orders = computed(() => this.teamOrder.orders(this.scope()));
}
