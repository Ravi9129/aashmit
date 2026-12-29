import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const GIFT_CARD_ROUTES: Routes = [
  {
    path: 'gift-cards',
    title: 'Gift cards | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/gift-cards-page/gift-cards-page').then((m) => m.GiftCardsPage),
  },
];
