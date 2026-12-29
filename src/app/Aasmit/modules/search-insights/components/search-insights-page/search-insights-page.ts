import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SearchLogService } from '../../services/search-log.service';

/** What shoppers search for. A search without products shows what to add next. */
@Component({
  selector: 'app-search-insights-page',
  imports: [ConsolePage, DatePipe, EmptyState],
  templateUrl: './search-insights-page.html',
  styleUrl: './search-insights-page.css',
})
export class SearchInsightsPage {
  protected readonly searches = inject(SearchLogService).searches;
}
