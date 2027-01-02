import { DecimalPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { AmountList } from '../amount-list/amount-list';
import { SalesChart } from '../sales-chart/sales-chart';
import { SalesReportService } from '../../services/sales-report.service';

@Component({
  selector: 'app-team-report-page',
  imports: [AmountList, ConsolePage, DecimalPipe, SalesChart],
  templateUrl: './team-report-page.html',
  styleUrl: './team-report-page.css',
})
export class TeamReportPage {
  readonly scope = input.required<TeamScope>();

  protected readonly ranges = [7, 30, 90];
  protected readonly days = signal(30);
  protected readonly report = inject(SalesReportService).report(this.scope, this.days);
}
