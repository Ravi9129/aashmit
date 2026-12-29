import { Component, computed, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { NoticeBoard } from '@modules/team-notices/components/notice-board/notice-board';
import { ConsoleLayout } from '@shared/components/console-layout/console-layout';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerStatusPanel } from '../../../components/seller-status-panel/seller-status-panel';
import { SELLER_LINKS } from '../../../data/seller-navigation.data';
import { SellerAccountService } from '../../../services/seller-account.service';

/** Seller area. Only an approved seller can use the pages; others see where they stand. */

@Component({
  selector: 'app-seller-layout',
  imports: [ConsoleLayout, NoticeBoard, RouterOutlet, SellerStatusPanel],
  templateUrl: './seller-layout.html',
  styleUrl: './seller-layout.css',
})
export class SellerLayout {
  private readonly sessionService = inject(SessionService);
  private readonly sellerAccount = inject(SellerAccountService);
  private readonly router = inject(Router);
  private readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly session = computed(() => this.sessionService.sessionOf('seller'));
  protected readonly seller = computed(() =>
    this.sellerAccount.sellerById(this.sessionService.sellerId()),
  );
  protected readonly links = computed(() =>
    this.seller()?.status === 'approved' ? SELLER_LINKS : [],
  );
  /** Why shoppers cannot see this seller's products now, or an empty text. */
  protected readonly notice = computed(() => {
    if (this.seller()?.id === OWN_SELLER_ID) return '';
    const { sellersAllowed, otherBrandsAllowed } = this.settings();
    if (!sellersAllowed) return 'Shoppers cannot see products of other sellers yet.';
    return otherBrandsAllowed ? '' : 'Shoppers can see only Aasmit brand products for now.';
  });

  protected signOut(): void {
    this.sessionService.signOut('seller');
    void this.router.navigateByUrl('/seller/sign-in');
  }
}
