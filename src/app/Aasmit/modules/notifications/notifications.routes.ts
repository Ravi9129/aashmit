import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const NOTIFICATION_ROUTES: Routes = [
  {
    path: 'notifications',
    title: 'Notifications | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/notifications-page/notifications-page').then((m) => m.NotificationsPage),
  },
];
