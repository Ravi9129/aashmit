import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const REFERRAL_ROUTES: Routes = [
  {
    path: 'invite',
    title: 'Invite friends | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () => import('./components/invite-page/invite-page').then((m) => m.InvitePage),
  },
];
