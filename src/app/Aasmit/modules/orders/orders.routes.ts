import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const ORDER_ROUTES: Routes = [
  {
    path: 'checkout',
    title: 'Checkout | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/checkout-page/checkout-page').then((m) => m.CheckoutPage),
  },
  {
    path: 'orders/:orderId/receipt',
    title: 'Receipt | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('@modules/receipts/components/order-receipt-page/order-receipt-page').then(
        (m) => m.OrderReceiptPage,
      ),
  },
  {
    path: 'order-placed/:checkoutId',
    title: 'Order placed | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/order-placed-page/order-placed-page').then((m) => m.OrderPlacedPage),
  },
];
