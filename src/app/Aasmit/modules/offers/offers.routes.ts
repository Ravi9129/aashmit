import { Routes } from '@angular/router';

export const OFFER_ROUTES: Routes = [
  {
    path: 'offers',
    title: 'Offers and coupons | Aasmit',
    loadComponent: () => import('./components/offers-page/offers-page').then((m) => m.OffersPage),
  },
];
