import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { Pager } from '@shared/components/pager/pager';
import { optionLabel } from '@shared/utils/product-variants';
import { StockNeed } from '../../models/stock-need.model';
import { StockPlanningService } from '../../services/stock-planning.service';

/** What our own store should order again from vendors. */
@Component({
  selector: 'app-stock-planning-page',
  imports: [ConsolePage, EmptyState, Pager, RouterLink],
  templateUrl: './stock-planning-page.html',
  styleUrl: './stock-planning-page.css',
})
export class StockPlanningPage {
  protected readonly pageSize = 24;
  protected readonly page = signal(1);
  protected readonly needs = inject(StockPlanningService).needs(() => ({
    page: this.page(),
    pageSize: this.pageSize,
  }));

  protected optionOf({ color, size }: StockNeed): string {
    return optionLabel({ color, size: size ?? undefined });
  }
}
