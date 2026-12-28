import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { optionLabel } from '@shared/utils/product-variants';
import { StockPlanningService } from '../../services/stock-planning.service';

/** What our own store should order again from vendors. */
@Component({
  selector: 'app-stock-planning-page',
  imports: [ConsolePage, EmptyState, RouterLink],
  templateUrl: './stock-planning-page.html',
  styleUrl: './stock-planning-page.css',
})
export class StockPlanningPage {
  private readonly stockPlanning = inject(StockPlanningService);
  protected readonly needs = computed(() => this.stockPlanning.needs());
  protected readonly optionLabel = optionLabel;
}
