import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';
import { OrderActions } from '../order-actions/order-actions';
import { OrderView } from '../order-view/order-view';

@Component({
  selector: 'app-team-order-page',
  imports: [ConsolePage, EmptyState, OrderActions, OrderView, RouterLink],
  templateUrl: './team-order-page.html',
  styleUrl: './team-order-page.css',
})
export class TeamOrderPage {
  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  readonly mayCancel = input(false);
  readonly hasReceipt = input(false);

  protected readonly order = inject(TeamOrderService).order(this.scope, this.orderId);
}
