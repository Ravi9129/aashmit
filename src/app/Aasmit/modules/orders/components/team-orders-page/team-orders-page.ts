import { Component, input } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { TeamScope } from '../../models/team-scope.model';
import { OrderList } from '../order-list/order-list';

@Component({
  selector: 'app-team-orders-page',
  imports: [ConsolePage, OrderList],
  templateUrl: './team-orders-page.html',
  styleUrl: './team-orders-page.css',
})
export class TeamOrdersPage {
  readonly heading = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  /** From the address. */
  readonly status = input<string>();
}
