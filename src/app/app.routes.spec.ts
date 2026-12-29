import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { routes } from './app.routes';

/** The page component that must open at each address. */
const PAGES: Record<string, string> = {
  '/': 'app-home-page app-product-card',
  '/products': 'app-product-card',
  '/clothing': 'app-product-card',
  '/jewellery': 'app-product-card',
  '/seller/register': 'app-store-layout app-seller-register-page',
  '/sell': 'app-seller-register-page',
  '/sign-in': 'app-sign-in-page',
  '/seller/sign-in': 'app-seller-sign-in-page',
  '/dashboard': 'app-dashboard-page',
  '/compare': 'app-compare-page',
  '/rewards': 'app-rewards-page',
  '/notifications': 'app-notifications-page',
  '/orders/any/receipt': 'app-order-receipt-page',
  '/seller/products/upload': 'app-bulk-upload-page',
  '/seller/deals': 'app-team-deals-page',
  '/master/deals': 'app-team-deals-page',
  '/master/activity': 'app-activity-page',
  '/master/banners': 'app-banners-page',
  '/master/areas': 'app-delivery-areas-page',
  '/logistic/areas': 'app-delivery-areas-page',
  '/seller': 'app-seller-dashboard-page',
  '/vendor': 'app-vendor-dashboard-page',
  '/vendor/orders': 'app-vendor-orders-page',
  '/seller/orders/any/label': 'app-shipping-label-page',
  '/logistic/shipments/any/label': 'app-shipping-label-page',
  '/master/stock-planning': 'app-stock-planning-page',
  '/logistic': 'app-logistic-layout router-outlet + *',
  '/master': 'app-master-dashboard-page',
  '/offers': 'app-coupon-card',
  '/track-order': 'app-track-order-page',
  '/brands': 'app-brand-list-page',
  '/stores/aasmit': 'app-store-page app-product-card',
  '/followed-stores': 'app-followed-stores-page',
  '/style-guide': 'app-article-list-page',
  '/style-guide/layer-a-hoodie': 'app-article-page',
  '/contact': 'app-contact-page',
  '/sitemap': 'app-sitemap-page',
  '/master/quantity-offers': 'app-quantity-offers-page',
  '/master/promotions': 'app-team-promotions-page',
  '/seller/promotions': 'app-team-promotions-page',
  '/master/articles': 'app-articles-page',
  '/master/newsletter': 'app-subscribers-page',
  '/master/checks': 'app-store-checks-page',
  '/wallet': 'app-wallet-page',
  '/gift-cards': 'app-gift-cards-page',
  '/invite': 'app-invite-page',
  '/security': 'app-security-page',
  '/shared-list?ids=blue-stone-ring': 'app-shared-list-page app-product-card',
  '/seller/coupons': 'app-seller-coupons-page',
  '/master/gift-cards': 'app-master-gift-cards-page',
  '/master/searches': 'app-search-insights-page',
  '/does-not-exist': 'app-not-found-page',
};

/** The first page loads most of the store, which takes longer than a normal test. */
const TIMEOUT = 20_000;

describe('routes', () => {
  for (const [url, selector] of Object.entries(PAGES)) {
    it(
      `opens the page of ${url}`,
      async () => {
        localStorage.clear();
        TestBed.inject(Router).resetConfig(routes);
        [0, 1, 2, 4, 5].forEach((index) =>
          TestBed.inject(SessionService).signIn(TEST_USERS[index]),
        );
        const harness = await RouterTestingHarness.create(url);
        await harness.fixture.whenStable();
        expect(harness.fixture.nativeElement.querySelector(selector)).not.toBeNull();
      },
      TIMEOUT,
    );
  }
});
