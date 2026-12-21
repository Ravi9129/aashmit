import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: 'products',
    title: 'All products | Aasmit',
    loadComponent: () =>
      import('./components/product-dashboard/product-dashboard').then((m) => m.ProductDashboard),
  },
];
