import { Routes } from '@angular/router';

export const GIFT_FINDER_ROUTES: Routes = [
  {
    path: 'gift-finder',
    title: 'Gift finder | Aasmit',
    loadComponent: () =>
      import('./components/gift-finder-page/gift-finder-page').then((m) => m.GiftFinderPage),
  },
];
