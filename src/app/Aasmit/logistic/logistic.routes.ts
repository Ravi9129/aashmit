import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

const shipmentPages = { scope: 'delivery', basePath: '/logistic/shipments' };

export const LOGISTIC_ROUTES: Routes = [
  {
    path: 'logistic/forgot-password',
    title: 'Forgot password | Aasmit',
    loadComponent: () =>
      import('./components/logistic-forgot-password-page/logistic-forgot-password-page').then(
        (m) => m.LogisticForgotPasswordPage,
      ),
  },
  {
    path: 'logistic/sign-in',
    title: 'Delivery sign in | Aasmit',
    loadComponent: () =>
      import('./components/logistic-sign-in-page/logistic-sign-in-page').then(
        (m) => m.LogisticSignInPage,
      ),
  },
  {
    path: 'logistic',
    title: 'Logistics | Aasmit',
    canActivate: [roleGuard('logistic')],
    loadComponent: () =>
      import('./components/logistic-layout/logistic-layout').then((m) => m.LogisticLayout),
    children: [
      {
        path: 'support',
        data: { role: 'logistic' },
        loadComponent: () =>
          import('@modules/support/components/team-support-page/team-support-page').then(
            (m) => m.TeamSupportPage,
          ),
      },
      {
        path: 'account',
        data: { role: 'logistic' },
        loadComponent: () =>
          import('@modules/team-account/components/team-account-page/team-account-page').then(
            (m) => m.TeamAccountPage,
          ),
      },
      {
        path: '',
        loadComponent: () =>
          import('./components/logistic-dashboard-page/logistic-dashboard-page').then(
            (m) => m.LogisticDashboardPage,
          ),
      },
      {
        path: 'shipments',
        data: { ...shipmentPages, heading: 'Shipments' },
        loadComponent: () =>
          import('@modules/orders/components/team-orders-page/team-orders-page').then(
            (m) => m.TeamOrdersPage,
          ),
      },
      {
        path: 'shipments/:orderId',
        data: { ...shipmentPages, allowedSteps: ['shipped', 'out-for-delivery', 'delivered'] },
        loadComponent: () =>
          import('@modules/orders/components/team-order-page/team-order-page').then(
            (m) => m.TeamOrderPage,
          ),
      },
      {
        path: 'shipments/:orderId/label',
        data: shipmentPages,
        loadComponent: () =>
          import('@modules/shipping-label/components/shipping-label-page/shipping-label-page').then(
            (m) => m.ShippingLabelPage,
          ),
      },
      {
        path: 'pickups',
        data: { scope: 'delivery', heading: 'Return pickups', allowedSteps: ['picked-up'] },
        loadComponent: () =>
          import('@modules/orders/components/team-returns-page/team-returns-page').then(
            (m) => m.TeamReturnsPage,
          ),
      },
      {
        path: 'run-sheet',
        loadComponent: () =>
          import('@modules/run-sheets/components/run-sheet-page/run-sheet-page').then(
            (m) => m.RunSheetPage,
          ),
      },
      {
        path: 'performance',
        loadComponent: () =>
          import('@modules/performance/components/courier-performance-page/courier-performance-page').then(
            (m) => m.CourierPerformancePage,
          ),
      },
      {
        path: 'cash',
        loadComponent: () =>
          import('./components/cash-on-delivery-page/cash-on-delivery-page').then(
            (m) => m.CashOnDeliveryPage,
          ),
      },
      {
        path: 'areas',
        loadComponent: () =>
          import('./components/delivery-areas-page/delivery-areas-page').then(
            (m) => m.DeliveryAreasPage,
          ),
      },
      {
        path: 'couriers',
        loadComponent: () =>
          import('./components/couriers-page/couriers-page').then((m) => m.CouriersPage),
      },
    ],
  },
];
