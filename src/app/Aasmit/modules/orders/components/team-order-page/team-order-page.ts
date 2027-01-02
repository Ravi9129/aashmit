import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { OrderStatusId } from '../../models/order.model';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';
import { OrderActions } from '../order-actions/order-actions';
import { OrderView } from '../order-view/order-view';

/** One order in the seller, logistic and master areas. The inputs come from the route. */

@Component({
  selector: 'app-team-order-page',
  imports: [ConsolePage, EmptyState, OrderActions, OrderView, RouterLink],
  templateUrl: './team-order-page.html',
  styleUrl: './team-order-page.css',
})
export class TeamOrderPage {
  private readonly teamOrder = inject(TeamOrderService);
  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  readonly allowedSteps = input.required<readonly OrderStatusId[]>();
  readonly mayCancel = input(false);
  readonly hasReceipt = input(false);
  protected readonly order = computed(() =>
    this.teamOrder.orders(this.scope()).find(({ id }) => id === this.orderId()),
  );
}
