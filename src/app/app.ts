import { ViewportScroller } from '@angular/common';
import { afterNextRender, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppearanceService } from '@modules/appearance/services/appearance.service';
import { ArtworkFilters } from '@modules/products/product-cards/components/artwork-filters/artwork-filters';
import { CartService } from '@modules/products/bag/services/cart.service';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { SessionService } from '@users/core/services/session.service';

@Component({
  imports: [ArtworkFilters, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    const scroller = inject(ViewportScroller);
    const collections = inject(LocalCollectionService);
    const appearance = inject(AppearanceService);
    const session = inject(SessionService);
    const cart = inject(CartService);
    const wishlist = inject(WishlistService);
    afterNextRender(() => {
      // Links such as /faq#returns stop below the sticky navbar.
      scroller.setOffset(() => [
        0,
        (document.querySelector<HTMLElement>('app-navbar')?.offsetHeight ?? 0) + 16,
      ]);
      collections.restoreAll();
      appearance.apply();
      session.restore();
      cart.restore();
      wishlist.restore();
    });
  }
}
