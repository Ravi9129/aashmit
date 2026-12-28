import { rupees } from '@shared/utils/rupees';
import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CompareBar } from '@modules/compare/components/compare-bar/compare-bar';
import { NotificationService } from '@modules/notifications/services/notification.service';
import { CartDrawer } from '@modules/products/components/cart-drawer/cart-drawer';
import { CartService } from '@modules/products/services/cart.service';
import { WishlistService } from '@modules/products/services/wishlist.service';
import { SearchForm } from '@modules/search/components/search-form/search-form';
import { AnnouncementBar } from '@shared/components/announcement-bar/announcement-bar';
import { Footer } from '@shared/components/footer/footer';
import { Navbar } from '@shared/components/navbar/navbar';
import { ScrollToTop } from '@shared/components/scroll-to-top/scroll-to-top';
import { SessionService } from '@users/core/services/session.service';

/** Navbar, footer and bag around every shopper page. The team areas have their own layout. */

@Component({
  selector: 'app-store-layout',
  imports: [
    AnnouncementBar,
    CartDrawer,
    CompareBar,
    Footer,
    Navbar,
    RouterOutlet,
    ScrollToTop,
    SearchForm,
  ],
  templateUrl: './store-layout.html',
  styleUrl: './store-layout.css',
})
export class StoreLayout {
  private readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);
  private readonly notification = inject(NotificationService);
  private readonly customerId = inject(SessionService).customerId;
  protected readonly unreadCount = computed(() => this.notification.unreadCount(this.customerId()));
  protected readonly announcement = computed(
    () =>
      this.settings().announcement ||
      `Free shipping on orders above ${rupees(this.settings().freeShippingAbove)}`,
  );

  /** A plain #hash link would leave the current page because of the base href. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
