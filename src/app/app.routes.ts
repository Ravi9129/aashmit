import { Routes } from '@angular/router';
import { CLOTHING_ROUTES } from '@modules/clothing/clothing.routes';
import { DASHBOARD_ROUTES } from '@modules/dashboard/dashboard.routes';
import { JEWELLERY_ROUTES } from '@modules/jewellery/jewellery.routes';
import { PAGE_ROUTES } from '@pages/pages.routes';

export const routes: Routes = [
  ...DASHBOARD_ROUTES,
  ...CLOTHING_ROUTES,
  ...JEWELLERY_ROUTES,
  // Keep last: the page routes end with the "not found" page.
  ...PAGE_ROUTES,
];
