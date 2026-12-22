import { Component, computed, inject, input } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ReturnStatusId } from '../../models/return-request.model';
import { TeamScope } from '../../models/team-scope.model';
import { TeamOrderService } from '../../services/team-order.service';
import { ReturnTable } from '../return-table/return-table';

/** Returns of the seller, logistic and master areas. The inputs come from the route data. */

@Component({
  selector: 'app-team-returns-page',
  imports: [ConsolePage, ReturnTable],
  templateUrl: './team-returns-page.html',
  styleUrl: './team-returns-page.css',
})
export class TeamReturnsPage {
  private readonly teamOrder = inject(TeamOrderService);
  readonly heading = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly allowedSteps = input.required<readonly ReturnStatusId[]>();
  protected readonly requests = computed(() => this.teamOrder.returns(this.scope()));
}
