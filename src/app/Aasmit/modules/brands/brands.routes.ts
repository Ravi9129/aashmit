import { Routes } from '@angular/router';

export const BRAND_ROUTES: Routes = [
  {
    path: 'brands/:brandId',
    title: 'Brand | Aasmit',
    loadComponent: () => import('./components/brand-page/brand-page').then((m) => m.BrandPage),
  },
];
