import { Component, inject, input, signal } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { ReturnInsightService } from '../../services/return-insight.service';

/** Products that come back most, with the reason and what to do. */
@Component({
  selector: 'app-return-insights-page',
  imports: [ConsolePage, EmptyState, Pager],
  templateUrl: './return-insights-page.html',
  styleUrl: './return-insights-page.css',
})
export class ReturnInsightsPage {
  /** From the route data. */
  readonly scope = input.required<TeamScope>();

  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly insights = inject(ReturnInsightService).insights(this.scope, () => ({
    page: this.page(),
    pageSize: this.pageSize,
  }));
}
