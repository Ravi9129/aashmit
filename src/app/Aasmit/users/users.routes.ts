import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const USER_ROUTES: Routes = [
  {
    path: 'sign-in',
    title: 'Sign in | Aasmit',
    loadComponent: () =>
      import('./core/components/sign-in-page/sign-in-page').then((m) => m.SignInPage),
  },
  {
    path: 'forgot-password',
    title: 'Forgot password | Aasmit',
    loadComponent: () =>
      import('./core/components/forgot-password-page/forgot-password-page').then(
        (m) => m.ForgotPasswordPage,
      ),
  },
  {
    path: 'sign-up',
    title: 'Create your account | Aasmit',
    loadComponent: () =>
      import('./core/components/sign-up-page/sign-up-page').then((m) => m.SignUpPage),
  },
  {
    path: 'orders',
    title: 'Your orders | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () => import('./components/orders-page/orders-page').then((m) => m.OrdersPage),
  },
  {
    path: 'orders/:orderId',
    title: 'Order | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/order-detail-page/order-detail-page').then((m) => m.OrderDetailPage),
  },
  {
    path: 'payments',
    title: 'Payments and refunds | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/payments-page/payments-page').then((m) => m.PaymentsPage),
  },
  {
    path: 'support',
    title: 'Support | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/support-page/support-page').then((m) => m.SupportPage),
  },
  {
    path: 'addresses',
    title: 'Saved addresses | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/addresses-page/addresses-page').then((m) => m.AddressesPage),
  },
  {
    path: 'my-reviews',
    title: 'Your reviews | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('@modules/my-reviews/components/my-reviews-page/my-reviews-page').then(
        (m) => m.MyReviewsPage,
      ),
  },
  {
    path: 'security',
    title: 'Password and privacy | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/security-page/security-page').then((m) => m.SecurityPage),
  },
  {
    path: 'profile',
    title: 'Your details | Aasmit',
    canActivate: [roleGuard('customer')],
    loadComponent: () =>
      import('./components/profile-page/profile-page').then((m) => m.ProfilePage),
  },
];
