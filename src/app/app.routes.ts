import { Routes } from '@angular/router';
import { LOGISTIC_ROUTES } from '@logistic/logistic.routes';
import { MASTER_ROUTES } from '@master/master.routes';
import { GIFT_FINDER_ROUTES } from '@modules/gift-finder/gift-finder.routes';
import { MEMBERSHIP_ROUTES } from '@modules/membership/membership.routes';
import { BULK_ORDER_ROUTES } from '@modules/bulk-orders/bulk-orders.routes';
import { COLLECTION_ROUTES } from '@modules/products/collections/collections.routes';
import { ARTICLE_ROUTES } from '@modules/articles/articles.routes';
import { BRAND_ROUTES } from '@modules/brands/brands.routes';
import { COMPARE_ROUTES } from '@modules/products/compare/compare.routes';
import { GIFT_CARD_ROUTES } from '@modules/gift-cards/gift-cards.routes';
import { NOTIFICATION_ROUTES } from '@modules/notifications/notifications.routes';
import { OFFER_ROUTES } from '@modules/offers/offers.routes';
import { ORDER_TRACKING_ROUTES } from '@modules/order-tracking/order-tracking.routes';
import { ORDER_ROUTES } from '@modules/orders/orders.routes';
import { PRODUCT_ROUTES } from '@modules/products/products.routes';
import { REFERRAL_ROUTES } from '@modules/referrals/referrals.routes';
import { REWARD_ROUTES } from '@modules/rewards/rewards.routes';
import { SHARED_LIST_ROUTES } from '@modules/shared-lists/shared-lists.routes';
import { STORE_ROUTES } from '@modules/stores/stores.routes';
import { WALLET_ROUTES } from '@modules/wallet/wallet.routes';
import { StoreLayout } from '@pages/components/store-layout/store-layout';
import { PAGE_ROUTES } from '@pages/pages.routes';
import { SELLER_REGISTER_ROUTES, SELLER_ROUTES } from '@seller/seller.routes';
import { USER_ROUTES } from '@users/users.routes';
import { VENDOR_ROUTES } from '@vendor/vendor.routes';

export const routes: Routes = [
  // Before the seller area, because its address also starts with /seller.
  { path: 'seller/register', component: StoreLayout, children: SELLER_REGISTER_ROUTES },
  { path: 'sell', redirectTo: '/seller/register' },
  // Team areas, each with its own sign-in page and layout.
  ...MASTER_ROUTES,
  ...SELLER_ROUTES,
  ...VENDOR_ROUTES,
  ...LOGISTIC_ROUTES,
  // Shopper pages, with the store navbar and footer.
  {
    path: '',
    component: StoreLayout,
    children: [
      ...PRODUCT_ROUTES,
      ...BRAND_ROUTES,
      ...COMPARE_ROUTES,
      ...STORE_ROUTES,
      ...ORDER_TRACKING_ROUTES,
      ...OFFER_ROUTES,
      ...ARTICLE_ROUTES,
      ...ORDER_ROUTES,
      ...REWARD_ROUTES,
      ...MEMBERSHIP_ROUTES,
      ...GIFT_FINDER_ROUTES,
      ...COLLECTION_ROUTES,
      ...BULK_ORDER_ROUTES,
      ...WALLET_ROUTES,
      ...GIFT_CARD_ROUTES,
      ...REFERRAL_ROUTES,
      ...SHARED_LIST_ROUTES,
      ...NOTIFICATION_ROUTES,
      ...USER_ROUTES,
      // Keep last: the page routes end with the "not found" page.
      ...PAGE_ROUTES,
    ],
  },
];
