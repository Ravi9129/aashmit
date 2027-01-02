import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CompareBar } from '@modules/products/compare/components/compare-bar/compare-bar';
import { DeliveryLocation } from '@modules/delivery/components/delivery-location/delivery-location';
import { HelpAssistant } from '@modules/help-assistant/components/help-assistant/help-assistant';
import { NewsletterForm } from '@modules/newsletter/components/newsletter-form/newsletter-form';
import { NotificationService } from '@modules/notifications/services/notification.service';
import { CartDrawer } from '@modules/products/bag/components/cart-drawer/cart-drawer';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { OptionDialog } from '@modules/products/bag/components/option-dialog/option-dialog';
import { OptionChoiceService } from '@modules/products/bag/services/option-choice.service';
import { CartService } from '@modules/products/bag/services/cart.service';
import { CategoryMenuService } from '@modules/products/categories/services/category-menu.service';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { QuickViewDialog } from '@modules/products/quick-view/components/quick-view-dialog/quick-view-dialog';
import { QuickViewService } from '@modules/products/quick-view/services/quick-view.service';
import { SearchForm } from '@modules/search/components/search-form/search-form';
import { AnnouncementBar } from '@shared/components/announcement-bar/announcement-bar';
import { Footer } from '@shared/components/footer/footer';
import { Navbar } from '@shared/components/navbar/navbar';
import { ScrollToTop } from '@shared/components/scroll-to-top/scroll-to-top';
import { rupees } from '@shared/utils/rupees';
import { SessionService } from '@users/core/services/session.service';
import { TrustStrip } from './sections/trust-strip/trust-strip';

/** Navbar, footer and bag around every shopper page. The team areas have their own layout. */

@Component({
  selector: 'app-store-layout',
  imports: [
    AnnouncementBar,
    CartDrawer,
    CompareBar,
    DeliveryLocation,
    Footer,
    HelpAssistant,
    Navbar,
    NewsletterForm,
    OptionDialog,
    ProductPicture,
    QuickViewDialog,
    RouterOutlet,
    ScrollToTop,
    SearchForm,
    TrustStrip,
  ],
  templateUrl: './store-layout.html',
  styleUrl: './store-layout.css',
})
export class StoreLayout {
  private readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly cart = inject(CartService);
  protected readonly optionChoice = inject(OptionChoiceService);
  protected readonly quickView = inject(QuickViewService);
  protected readonly wishlist = inject(WishlistService);
  protected readonly categoryMenu = inject(CategoryMenuService);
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
