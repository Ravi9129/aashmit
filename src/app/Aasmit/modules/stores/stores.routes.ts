import { Routes } from '@angular/router';

export const STORE_ROUTES: Routes = [
  {
    path: 'stores/:sellerId',
    title: 'Store | Aasmit',
    loadComponent: () => import('./components/store-page/store-page').then((m) => m.StorePage),
  },
  {
    path: 'followed-stores',
    title: 'Followed stores | Aasmit',
    loadComponent: () =>
      import('./components/followed-stores-page/followed-stores-page').then(
        (m) => m.FollowedStoresPage,
      ),
  },
];
