import { Routes } from '@angular/router';

export const ORDER_TRACKING_ROUTES: Routes = [
  {
    path: 'track-order',
    title: 'Track your order | Aasmit',
    loadComponent: () =>
      import('./components/track-order-page/track-order-page').then((m) => m.TrackOrderPage),
  },
];
