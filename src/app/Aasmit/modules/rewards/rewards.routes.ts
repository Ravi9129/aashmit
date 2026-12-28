import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const REWARD_ROUTES: Routes = [
  {
    path: 'rewards',
    title: 'Reward points | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/rewards-page/rewards-page').then((m) => m.RewardsPage),
  },
];
