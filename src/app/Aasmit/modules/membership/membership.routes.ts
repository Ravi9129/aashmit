import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const MEMBERSHIP_ROUTES: Routes = [
  {
    path: 'membership',
    title: 'Your membership | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/membership-page/membership-page').then((m) => m.MembershipPage),
  },
];
