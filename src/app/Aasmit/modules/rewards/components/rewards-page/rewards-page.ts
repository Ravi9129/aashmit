import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { CREDIT_REASON_LABELS } from '@modules/wallet/data/credit-reasons.data';
import { RewardPointService } from '../../services/reward-point.service';

/** Points of the shopper: what can be used now and where every point came from. */
@Component({
  selector: 'app-rewards-page',
  imports: [DatePipe, DecimalPipe, EmptyState, PageHeader, RouterLink, StatTile],
  templateUrl: './rewards-page.html',
  styleUrl: './rewards-page.css',
})
export class RewardsPage {
  protected readonly points = inject(RewardPointService).points;
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly labels = CREDIT_REASON_LABELS;
}
