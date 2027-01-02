import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { SessionService } from '@users/core/services/session.service';
import { MembershipService } from '../../services/membership.service';

/** Level of the shopper, the way to the next one, and what each level gives. */
@Component({
  selector: 'app-membership-page',
  imports: [DecimalPipe, PageHeader],
  templateUrl: './membership-page.html',
  styleUrl: './membership-page.css',
})
export class MembershipPage {
  protected readonly membership = inject(MembershipService);
  private readonly customerId = inject(SessionService).customerId;
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
  protected readonly level = computed(() => this.membership.levelOf(this.customerId()));
  protected readonly next = computed(() => this.membership.nextLevel(this.customerId()));
  protected readonly spent = computed(() => this.membership.spent(this.customerId()));
}
