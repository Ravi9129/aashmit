import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { PageHeader } from '@shared/components/page-header/page-header';
import { MembershipService } from '../../services/membership.service';

/** Level of the shopper, the way to the next one, and what each level gives. */
@Component({
  selector: 'app-membership-page',
  imports: [DecimalPipe, PageHeader],
  templateUrl: './membership-page.html',
  styleUrl: './membership-page.css',
})
export class MembershipPage {
  protected readonly membership = inject(MembershipService).membership;
  protected readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly parents = [{ label: 'My account', path: '/dashboard' }];
}
