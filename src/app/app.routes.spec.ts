import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { UserRole } from '@users/core/models/session.model';
import { sampleCompany } from '@seller/testing/sample-company';
import { fakeApi } from '@shared/testing/fake-api';
import { signInAs } from '@shared/testing/sign-in-as';
import { routes } from './app.routes';

/** The page component that must open at each address. */
const PAGES: Record<string, string> = {
  '/': 'app-home-page app-product-card',
  '/products': 'app-product-card',
  '/categories': 'app-category-list-page app-product-picture',
  '/category/clothing': 'app-category-page app-product-card',
  '/category/jewellery/rings': 'app-category-page app-product-card',
  '/master/categories': 'app-categories-page',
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
  '/master/appearance': 'app-appearance-page',
  '/master/banners': 'app-banners-page',
  '/master/areas': 'app-delivery-areas-page',
  '/logistic/areas': 'app-delivery-areas-page',
  '/seller': 'app-seller-dashboard-page',
  '/vendor': 'app-vendor-dashboard-page',
  '/vendor/orders': 'app-vendor-orders-page',
  '/seller/orders/any/receipt': 'app-team-receipt-page',
  '/master/orders/any/receipt': 'app-team-receipt-page',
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
  '/my-reviews': 'app-my-reviews-page',
  '/seller/packing': 'app-packing-page',
  '/seller/performance': 'app-seller-performance-page',
  '/vendor/prices': 'app-vendor-prices-page',
  '/logistic/support': 'app-team-support-page',
  '/logistic/account': 'app-team-account-page app-change-password-form',
  '/seller/account': 'app-team-account-page app-change-password-form',
  '/vendor/account': 'app-team-account-page app-change-password-form',
  '/master/account': 'app-team-account-page app-change-password-form',
  '/master/delivery-staff': 'app-delivery-staff-page',
  '/collections': 'app-collections-page app-collection-list',
  '/collections/weekend-trip': 'app-collection-page app-product-card',
  '/bulk-order': 'app-bulk-order-page',
  '/master/collections': 'app-team-collections-page',
  '/master/bulk-orders': 'app-team-bulk-orders-page',
  '/membership': 'app-membership-page',
  '/gift-finder': 'app-gift-finder-page app-product-card',
  '/seller/listing-quality': 'app-listing-quality-page',
  '/seller/return-reasons': 'app-return-insights-page',
  '/master/return-reasons': 'app-return-insights-page',
  '/master/membership': 'app-membership-levels-page',
  '/logistic/run-sheet': 'app-run-sheet-page',
  '/logistic/performance': 'app-courier-performance-page',
  '/master/customers/any': 'app-customer-page',
  '/master/performance': 'app-team-performance-page',
  '/master/notices': 'app-team-notices-page',
  '/master/earnings': 'app-earnings-page',
  '/does-not-exist': 'app-not-found-page',
};

/** The first page loads most of the store, which takes longer than a normal test. */
const TIMEOUT = 20_000;
const ROLES: UserRole[] = ['customer', 'master', 'seller', 'vendor', 'logistic'];

describe('routes', () => {
  for (const [url, selector] of Object.entries(PAGES)) {
    it(
      `opens the page of ${url}`,
      async () => {
        localStorage.clear();
        TestBed.inject(Router).resetConfig(routes);
        ROLES.forEach((role) => signInAs({ role }));
        fakeApi()
          .on('GET /seller/company', sampleCompany({ isOwnStore: true }))
          .on('GET /store/offers', SAMPLE_OFFERS)
          .on('GET /store/stores/aasmit', {
            sellerId: 1,
            slug: 'aasmit',
            storeName: 'Aasmit',
            isOwnStore: true,
          })
          .on('GET /store/collections', [
            {
              slug: 'weekend-trip',
              name: 'Weekend trip',
              description: '',
              products: SAMPLE_PRODUCTS.slice(0, 3).map(sampleCard),
            },
          ]);
        const harness = await RouterTestingHarness.create(url);
        await harness.fixture.whenStable();
        expect(harness.fixture.nativeElement.querySelector(selector)).not.toBeNull();
      },
      TIMEOUT,
    );
  }
});
