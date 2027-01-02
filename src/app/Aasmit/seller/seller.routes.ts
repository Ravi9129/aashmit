import { Routes } from '@angular/router';
import { roleGuard } from '@users/core/guards/role.guard';

const orderPages = { scope: 'own', basePath: '/seller/orders' };

/** The seller area. The public registration page is SELLER_REGISTER_ROUTES. */
export const SELLER_ROUTES: Routes = [
  {
    path: 'seller/forgot-password',
    title: 'Forgot password | Aasmit',
    loadComponent: () =>
      import('./core/components/seller-forgot-password-page/seller-forgot-password-page').then(
        (m) => m.SellerForgotPasswordPage,
      ),
  },
  {
    path: 'seller/sign-in',
    title: 'Seller sign in | Aasmit',
    loadComponent: () =>
      import('./core/components/seller-sign-in-page/seller-sign-in-page').then(
        (m) => m.SellerSignInPage,
      ),
  },
  {
    path: 'seller',
    title: 'Seller | Aasmit',
    canActivate: [roleGuard('seller')],
    loadComponent: () =>
      import('./core/components/seller-layout/seller-layout').then((m) => m.SellerLayout),
    children: [
      {
        path: 'account',
        data: { role: 'seller' },
        loadComponent: () =>
          import('@modules/team-account/components/team-account-page/team-account-page').then(
            (m) => m.TeamAccountPage,
          ),
      },
      {
        path: '',
        loadComponent: () =>
          import('./components/seller-dashboard-page/seller-dashboard-page').then(
            (m) => m.SellerDashboardPage,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./components/seller-products-page/seller-products-page').then(
            (m) => m.SellerProductsPage,
          ),
      },
      {
        path: 'products/new',
        loadComponent: () =>
          import('./components/product-form-page/product-form-page').then((m) => m.ProductFormPage),
      },
      {
        path: 'products/upload',
        loadComponent: () =>
          import('./components/bulk-upload-page/bulk-upload-page').then((m) => m.BulkUploadPage),
      },
      {
        path: 'products/:productId',
        loadComponent: () =>
          import('./components/product-form-page/product-form-page').then((m) => m.ProductFormPage),
      },
      {
        path: 'listing-quality',
        loadComponent: () =>
          import('@modules/listing-quality/components/listing-quality-page/listing-quality-page').then(
            (m) => m.ListingQualityPage,
          ),
      },
      {
        path: 'return-reasons',
        data: { scope: 'own' },
        loadComponent: () =>
          import('@modules/return-insights/components/return-insights-page/return-insights-page').then(
            (m) => m.ReturnInsightsPage,
          ),
      },
      {
        path: 'stock',
        loadComponent: () => import('./components/stock-page/stock-page').then((m) => m.StockPage),
      },
      {
        path: 'promotions',
        data: { scope: 'own' },
        loadComponent: () =>
          import('@modules/promotions/components/team-promotions-page/team-promotions-page').then(
            (m) => m.TeamPromotionsPage,
          ),
      },
      {
        path: 'coupons',
        loadComponent: () =>
          import('./components/seller-coupons-page/seller-coupons-page').then(
            (m) => m.SellerCouponsPage,
          ),
      },
      {
        path: 'deals',
        data: { scope: 'own' },
        loadComponent: () =>
          import('@modules/deals/components/team-deals-page/team-deals-page').then(
            (m) => m.TeamDealsPage,
          ),
      },
      {
        path: 'orders',
        data: { ...orderPages, heading: 'Orders' },
        loadComponent: () =>
          import('@modules/orders/components/team-orders-page/team-orders-page').then(
            (m) => m.TeamOrdersPage,
          ),
      },
      {
        path: 'orders/:orderId',
        data: {
          ...orderPages,
          allowedSteps: ['confirmed', 'packed'],
          mayCancel: true,
          hasReceipt: true,
        },
        loadComponent: () =>
          import('@modules/orders/components/team-order-page/team-order-page').then(
            (m) => m.TeamOrderPage,
          ),
      },
      {
        path: 'orders/:orderId/receipt',
        data: orderPages,
        loadComponent: () =>
          import('@modules/receipts/components/team-receipt-page/team-receipt-page').then(
            (m) => m.TeamReceiptPage,
          ),
      },
      {
        path: 'orders/:orderId/label',
        data: orderPages,
        loadComponent: () =>
          import('@modules/shipping-label/components/shipping-label-page/shipping-label-page').then(
            (m) => m.ShippingLabelPage,
          ),
      },
      {
        path: 'returns',
        data: {
          scope: 'own',
          heading: 'Returns',
          allowedSteps: ['approved', 'rejected', 'completed'],
        },
        loadComponent: () =>
          import('@modules/orders/components/team-returns-page/team-returns-page').then(
            (m) => m.TeamReturnsPage,
          ),
      },
      {
        path: 'brands',
        loadComponent: () =>
          import('./components/seller-brands-page/seller-brands-page').then(
            (m) => m.SellerBrandsPage,
          ),
      },
      {
        path: 'feedback',
        loadComponent: () =>
          import('./components/seller-feedback-page/seller-feedback-page').then(
            (m) => m.SellerFeedbackPage,
          ),
      },
      {
        path: 'packing',
        loadComponent: () =>
          import('@modules/packing/components/packing-page/packing-page').then(
            (m) => m.PackingPage,
          ),
      },
      {
        path: 'performance',
        loadComponent: () =>
          import('@modules/performance/components/seller-performance-page/seller-performance-page').then(
            (m) => m.SellerPerformancePage,
          ),
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./components/seller-payments-page/seller-payments-page').then(
            (m) => m.SellerPaymentsPage,
          ),
      },
      {
        path: 'reports',
        data: { scope: 'own' },
        loadComponent: () =>
          import('@modules/reports/components/team-report-page/team-report-page').then(
            (m) => m.TeamReportPage,
          ),
      },
      {
        path: 'support',
        data: { role: 'seller' },
        loadComponent: () =>
          import('@modules/support/components/team-support-page/team-support-page').then(
            (m) => m.TeamSupportPage,
          ),
      },
      {
        path: 'store',
        loadComponent: () =>
          import('./components/store-details-page/store-details-page').then(
            (m) => m.StoreDetailsPage,
          ),
      },
    ],
  },
];

/** Shown at /seller/register with the store navbar and footer. */
export const SELLER_REGISTER_ROUTES: Routes = [
  {
    path: '',
    title: 'Sell on Aasmit | Aasmit',
    loadComponent: () =>
      import('./components/seller-register-page/seller-register-page').then(
        (m) => m.SellerRegisterPage,
      ),
  },
];
