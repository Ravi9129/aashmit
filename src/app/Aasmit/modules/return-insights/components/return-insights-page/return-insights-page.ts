import { Component, computed, inject, input } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ReturnInsightService } from '../../services/return-insight.service';

/** Products that come back most, with the reason and what to do. */
@Component({
  selector: 'app-return-insights-page',
  imports: [ConsolePage, EmptyState],
  templateUrl: './return-insights-page.html',
  styleUrl: './return-insights-page.css',
})
export class ReturnInsightsPage {
  private readonly returnInsight = inject(ReturnInsightService);

  /** From the route data. */
  readonly scope = input.required<TeamScope>();
  protected readonly insights = computed(() => this.returnInsight.insights(this.scope()));
}
