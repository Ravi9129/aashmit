import { Routes } from '@angular/router';

export const SHARED_LIST_ROUTES: Routes = [
  {
    path: 'shared-list',
    title: 'Shared list | Aasmit',
    loadComponent: () =>
      import('./components/shared-list-page/shared-list-page').then((m) => m.SharedListPage),
  },
];
