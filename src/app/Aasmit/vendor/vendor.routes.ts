import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

export const VENDOR_ROUTES: Routes = [
  {
    path: 'vendor/forgot-password',
    title: 'Forgot password | Aasmit',
    loadComponent: () =>
      import('./core/components/vendor-forgot-password-page/vendor-forgot-password-page').then(
        (m) => m.VendorForgotPasswordPage,
      ),
  },
  {
    path: 'vendor/sign-in',
    title: 'Vendor sign in | Aasmit',
    loadComponent: () =>
      import('./core/components/vendor-sign-in-page/vendor-sign-in-page').then(
        (m) => m.VendorSignInPage,
      ),
  },
  {
    path: 'vendor',
    title: 'Vendor | Aasmit',
    canActivate: [roleGuard('vendor')],
    loadComponent: () =>
      import('./core/components/vendor-layout/vendor-layout').then((m) => m.VendorLayout),
    children: [
      {
        path: 'account',
        data: { role: 'vendor' },
        loadComponent: () =>
          import('@modules/team-account/components/team-account-page/team-account-page').then(
            (m) => m.TeamAccountPage,
          ),
      },
      {
        path: '',
        loadComponent: () =>
          import('./components/vendor-dashboard-page/vendor-dashboard-page').then(
            (m) => m.VendorDashboardPage,
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./components/vendor-orders-page/vendor-orders-page').then(
            (m) => m.VendorOrdersPage,
          ),
      },
      {
        path: 'prices',
        loadComponent: () =>
          import('@modules/vendor-prices/components/vendor-prices-page/vendor-prices-page').then(
            (m) => m.VendorPricesPage,
          ),
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./components/vendor-payments-page/vendor-payments-page').then(
            (m) => m.VendorPaymentsPage,
          ),
      },
      {
        path: 'support',
        data: { role: 'vendor' },
        loadComponent: () =>
          import('@modules/support/components/team-support-page/team-support-page').then(
            (m) => m.TeamSupportPage,
          ),
      },
      {
        path: 'company',
        loadComponent: () =>
          import('./components/vendor-company-page/vendor-company-page').then(
            (m) => m.VendorCompanyPage,
          ),
      },
    ],
  },
];
