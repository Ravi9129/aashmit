import { Component, computed, inject } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { SessionService } from '@users/core/services/session.service';
import { SellerPerformanceService } from '../../services/seller-performance.service';

/** The own numbers of a seller, with advice. */
@Component({
  selector: 'app-seller-performance-page',
  imports: [ConsolePage, EmptyState, StatTile],
  templateUrl: './seller-performance-page.html',
  styleUrl: './seller-performance-page.css',
})
export class SellerPerformancePage {
  private readonly service = inject(SellerPerformanceService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly performance = computed(() => this.service.of(this.sellerId()));
  protected readonly advice = computed(() => this.service.advice(this.performance()));
}
