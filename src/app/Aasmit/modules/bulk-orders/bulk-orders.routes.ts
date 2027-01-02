import { Routes } from '@angular/router';

export const BULK_ORDER_ROUTES: Routes = [
  {
    path: 'bulk-order',
    title: 'Bulk orders | Aasmit',
    loadComponent: () =>
      import('./components/bulk-order-page/bulk-order-page').then((m) => m.BulkOrderPage),
  },
];
