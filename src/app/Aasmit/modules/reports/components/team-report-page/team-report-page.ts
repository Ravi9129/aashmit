import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { SalesReportService } from '../../services/sales-report.service';
import { AmountList } from '../amount-list/amount-list';
import { SalesChart } from '../sales-chart/sales-chart';

/** Sales report of the seller and master areas. The scope comes from the route data. */

@Component({
  selector: 'app-team-report-page',
  imports: [AmountList, ConsolePage, DecimalPipe, SalesChart],
  templateUrl: './team-report-page.html',
  styleUrl: './team-report-page.css',
})
export class TeamReportPage {
  private readonly teamOrder = inject(TeamOrderService);
  private readonly salesReport = inject(SalesReportService);
  readonly scope = input.required<TeamScope>();
  protected readonly ranges = [7, 30, 90];
  protected readonly days = signal(30);
  protected readonly report = computed(() =>
    this.salesReport.report(this.teamOrder.orders(this.scope()), this.days()),
  );
}
