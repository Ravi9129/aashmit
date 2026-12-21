import { ViewportScroller } from '@angular/common';
import { afterNextRender, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnnouncementBar } from '@shared/components/announcement-bar/announcement-bar';
import { ArtworkFilters } from '@modules/dashboard/components/artwork-filters/artwork-filters';
import { CartDrawer } from '@modules/dashboard/components/cart-drawer/cart-drawer';
import { Footer } from '@shared/components/footer/footer';
import { Navbar } from '@shared/components/navbar/navbar';
import { ScrollToTop } from '@shared/components/scroll-to-top/scroll-to-top';
import { SITE_CONFIG } from '@shared/data/site.config';
import { CartService } from '@modules/dashboard/services/cart.service';
import { WishlistService } from '@modules/dashboard/services/wishlist.service';

@Component({
  imports: [ArtworkFilters, AnnouncementBar, CartDrawer, Footer, Navbar, RouterOutlet, ScrollToTop],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly announcement = `Free shipping on orders above ₹${SITE_CONFIG.freeShippingAbove}`;

  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);

  constructor() {
    const scroller = inject(ViewportScroller);
    afterNextRender(() => {
      // Links such as /faq#returns stop below the sticky navbar.
      scroller.setOffset(() => [
        0,
        (document.querySelector<HTMLElement>('app-navbar')?.offsetHeight ?? 0) + 16,
      ]);
      this.cart.restore();
      this.wishlist.restore();
    });
  }

  /** A plain #hash link would leave the current page because of the base href. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
