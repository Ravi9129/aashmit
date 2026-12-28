import { Routes } from '@angular/router';

export const BRAND_ROUTES: Routes = [
  {
    path: 'brands',
    title: 'Brands | Aasmit',
    loadComponent: () =>
      import('./components/brand-list-page/brand-list-page').then((m) => m.BrandListPage),
  },
  {
    path: 'brands/:brandId',
    title: 'Brand | Aasmit',
    loadComponent: () => import('./components/brand-page/brand-page').then((m) => m.BrandPage),
  },
];
