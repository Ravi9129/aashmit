import { Routes } from '@angular/router';
import { LOGISTIC_ROUTES } from '@logistic/logistic.routes';
import { MASTER_ROUTES } from '@master/master.routes';
import { BRAND_ROUTES } from '@modules/brands/brands.routes';
import { CLOTHING_ROUTES } from '@modules/clothing/clothing.routes';
import { JEWELLERY_ROUTES } from '@modules/jewellery/jewellery.routes';
import { ORDER_ROUTES } from '@modules/orders/orders.routes';
import { PRODUCT_ROUTES } from '@modules/products/products.routes';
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
      ...CLOTHING_ROUTES,
      ...JEWELLERY_ROUTES,
      ...ORDER_ROUTES,
      ...USER_ROUTES,
      // Keep last: the page routes end with the "not found" page.
      ...PAGE_ROUTES,
    ],
  },
];
