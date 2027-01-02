import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { MembershipService } from '@modules/membership/services/membership.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { SessionService } from '@users/core/services/session.service';
import { RewardPointService } from '../../services/reward-point.service';

/** Points of the shopper: what can be used now and where every point came from. */
@Component({
  selector: 'app-rewards-page',
  imports: [DecimalPipe, EmptyState, PageHeader, RouterLink, StatTile],
  templateUrl: './rewards-page.html',
  styleUrl: './rewards-page.css',
})
export class RewardsPage {
  private readonly rewardPoint = inject(RewardPointService);
  private readonly customerId = inject(SessionService).customerId;
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  private readonly membership = inject(MembershipService);
  protected readonly percent = computed(() => this.membership.rewardPercent(this.customerId()));
  protected readonly entries = computed(() => this.rewardPoint.entries(this.customerId()));
  protected readonly balance = computed(() => this.rewardPoint.balance(this.customerId()));
  protected readonly waiting = computed(() =>
    this.entries()
      .filter(({ isWaiting }) => isWaiting)
      .reduce((sum, { earned }) => sum + earned, 0),
  );
}
