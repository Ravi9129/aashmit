import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CartDrawer } from '@modules/products/components/cart-drawer/cart-drawer';
import { CartService } from '@modules/products/services/cart.service';
import { WishlistService } from '@modules/products/services/wishlist.service';
import { AnnouncementBar } from '@shared/components/announcement-bar/announcement-bar';
import { Footer } from '@shared/components/footer/footer';
import { Navbar } from '@shared/components/navbar/navbar';
import { ScrollToTop } from '@shared/components/scroll-to-top/scroll-to-top';

/** Navbar, footer and bag around every shopper page. The team areas have their own layout. */

@Component({
  selector: 'app-store-layout',
  imports: [AnnouncementBar, CartDrawer, Footer, Navbar, RouterOutlet, ScrollToTop],
  templateUrl: './store-layout.html',
  styleUrl: './store-layout.css',
})
export class StoreLayout {
  private readonly settings = inject(MarketplaceSettingsService).settings;
  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);
  protected readonly announcement = computed(
    () => `Free shipping on orders above ₹${this.settings().freeShippingAbove}`,
  );

  /** A plain #hash link would leave the current page because of the base href. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
