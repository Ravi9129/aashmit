import { Component, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { PerformanceService } from '../../services/performance.service';

/** The own numbers of a seller, with advice. */
@Component({
  selector: 'app-seller-performance-page',
  imports: [ConsolePage, EmptyState, StatTile],
  templateUrl: './seller-performance-page.html',
  styleUrl: './seller-performance-page.css',
})
export class SellerPerformancePage {
  protected readonly performance = inject(PerformanceService).own();
}
