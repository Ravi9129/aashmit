import { Routes } from '@angular/router';
import { masterAccessGuard } from './core/guards/master-access.guard';
import { roleGuard } from '@users/core/guards/role.guard';

const orderPages = { scope: 'all', basePath: '/master/orders' };

export const MASTER_ROUTES: Routes = [
  {
    path: 'master/forgot-password',
    title: 'Forgot password | Aasmit',
    loadComponent: () =>
      import('./core/components/master-forgot-password-page/master-forgot-password-page').then(
        (m) => m.MasterForgotPasswordPage,
      ),
  },
  {
    path: 'master/sign-in',
    title: 'Master sign in | Aasmit',
    loadComponent: () =>
      import('./core/components/master-sign-in-page/master-sign-in-page').then(
        (m) => m.MasterSignInPage,
      ),
  },
  {
    path: 'master',
    title: 'Master | Aasmit',
    canActivate: [roleGuard('master')],
    canActivateChild: [masterAccessGuard],
    loadComponent: () =>
      import('./core/components/master-layout/master-layout').then((m) => m.MasterLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./components/master-dashboard-page/master-dashboard-page').then(
            (m) => m.MasterDashboardPage,
          ),
      },
      {
        path: 'reports',
        data: { scope: 'all' },
        loadComponent: () =>
          import('@modules/reports/components/team-report-page/team-report-page').then(
            (m) => m.TeamReportPage,
          ),
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('@modules/products/categories/components/categories-page/categories-page').then(
            (m) => m.CategoriesPage,
          ),
      },
      {
        path: 'gift-cards',
        loadComponent: () =>
          import('@modules/gift-cards/components/master-gift-cards-page/master-gift-cards-page').then(
            (m) => m.MasterGiftCardsPage,
          ),
      },
      {
        path: 'customers/:customerId',
        loadComponent: () =>
          import('@modules/customer-care/components/customer-page/customer-page').then(
            (m) => m.CustomerPage,
          ),
      },
      {
        path: 'membership',
        loadComponent: () =>
          import('@modules/membership/components/membership-levels-page/membership-levels-page').then(
            (m) => m.MembershipLevelsPage,
          ),
      },
      {
        path: 'return-reasons',
        data: { scope: 'all' },
        loadComponent: () =>
          import('@modules/return-insights/components/return-insights-page/return-insights-page').then(
            (m) => m.ReturnInsightsPage,
          ),
      },
      {
        path: 'collections',
        loadComponent: () =>
          import('@modules/products/collections/components/team-collections-page/team-collections-page').then(
            (m) => m.TeamCollectionsPage,
          ),
      },
      {
        path: 'bulk-orders',
        loadComponent: () =>
          import('@modules/bulk-orders/components/team-bulk-orders-page/team-bulk-orders-page').then(
            (m) => m.TeamBulkOrdersPage,
          ),
      },
      {
        path: 'performance',
        loadComponent: () =>
          import('@modules/performance/components/team-performance-page/team-performance-page').then(
            (m) => m.TeamPerformancePage,
          ),
      },
      {
        path: 'notices',
        loadComponent: () =>
          import('@modules/team-notices/components/team-notices-page/team-notices-page').then(
            (m) => m.TeamNoticesPage,
          ),
      },
      {
        path: 'earnings',
        loadComponent: () =>
          import('@modules/earnings/components/earnings-page/earnings-page').then(
            (m) => m.EarningsPage,
          ),
      },
      {
        path: 'searches',
        loadComponent: () =>
          import('@modules/search-insights/components/search-insights-page/search-insights-page').then(
            (m) => m.SearchInsightsPage,
          ),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./components/customers-page/customers-page').then((m) => m.CustomersPage),
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./components/master-support-page/master-support-page').then(
            (m) => m.MasterSupportPage,
          ),
      },
      {
        path: 'account',
        data: { role: 'master' },
        loadComponent: () =>
          import('@modules/team-account/components/team-account-page/team-account-page').then(
            (m) => m.TeamAccountPage,
          ),
      },
      {
        path: 'delivery-staff',
        loadComponent: () =>
          import('@logistic/components/delivery-staff-page/delivery-staff-page').then(
            (m) => m.DeliveryStaffPage,
          ),
      },
      {
        path: 'staff',
        loadComponent: () => import('./components/staff-page/staff-page').then((m) => m.StaffPage),
      },
      {
        path: 'control',
        loadComponent: () =>
          import('./components/marketplace-control-page/marketplace-control-page').then(
            (m) => m.MarketplaceControlPage,
          ),
      },
      {
        path: 'sellers',
        loadComponent: () =>
          import('./components/sellers-page/sellers-page').then((m) => m.SellersPage),
      },
      {
        path: 'brands',
        loadComponent: () =>
          import('./components/master-brands-page/master-brands-page').then(
            (m) => m.MasterBrandsPage,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./components/master-products-page/master-products-page').then(
            (m) => m.MasterProductsPage,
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
          allowedSteps: ['confirmed', 'packed', 'shipped', 'out-for-delivery', 'delivered'],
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
        data: { scope: 'all', basePath: '/master/orders' },
        loadComponent: () =>
          import('@modules/shipping-label/components/shipping-label-page/shipping-label-page').then(
            (m) => m.ShippingLabelPage,
          ),
      },
      {
        path: 'stock-planning',
        loadComponent: () =>
          import('@modules/stock-planning/components/stock-planning-page/stock-planning-page').then(
            (m) => m.StockPlanningPage,
          ),
      },
      {
        path: 'returns',
        data: {
          scope: 'all',
          heading: 'Returns',
          allowedSteps: ['approved', 'rejected', 'picked-up', 'completed'],
        },
        loadComponent: () =>
          import('@modules/orders/components/team-returns-page/team-returns-page').then(
            (m) => m.TeamReturnsPage,
          ),
      },
      {
        path: 'quantity-offers',
        loadComponent: () =>
          import('@modules/quantity-offers/components/quantity-offers-page/quantity-offers-page').then(
            (m) => m.QuantityOffersPage,
          ),
      },
      {
        path: 'promotions',
        data: { scope: 'all' },
        loadComponent: () =>
          import('@modules/promotions/components/team-promotions-page/team-promotions-page').then(
            (m) => m.TeamPromotionsPage,
          ),
      },
      {
        path: 'articles',
        loadComponent: () =>
          import('@modules/articles/components/articles-page/articles-page').then(
            (m) => m.ArticlesPage,
          ),
      },
      {
        path: 'newsletter',
        loadComponent: () =>
          import('@modules/newsletter/components/subscribers-page/subscribers-page').then(
            (m) => m.SubscribersPage,
          ),
      },
      {
        path: 'checks',
        loadComponent: () =>
          import('@modules/store-checks/components/store-checks-page/store-checks-page').then(
            (m) => m.StoreChecksPage,
          ),
      },
      {
        path: 'deals',
        data: { scope: 'all' },
        loadComponent: () =>
          import('@modules/deals/components/team-deals-page/team-deals-page').then(
            (m) => m.TeamDealsPage,
          ),
      },
      {
        path: 'areas',
        loadComponent: () =>
          import('@logistic/components/delivery-areas-page/delivery-areas-page').then(
            (m) => m.DeliveryAreasPage,
          ),
      },
      {
        path: 'appearance',
        loadComponent: () =>
          import('@modules/appearance/components/appearance-page/appearance-page').then(
            (m) => m.AppearancePage,
          ),
      },
      {
        path: 'banners',
        loadComponent: () =>
          import('./components/banners-page/banners-page').then((m) => m.BannersPage),
      },
      {
        path: 'activity',
        loadComponent: () =>
          import('@modules/activity/components/activity-page/activity-page').then(
            (m) => m.ActivityPage,
          ),
      },
      {
        path: 'coupons',
        loadComponent: () =>
          import('./components/coupons-page/coupons-page').then((m) => m.CouponsPage),
      },
      {
        path: 'commission',
        loadComponent: () =>
          import('./components/commission-page/commission-page').then((m) => m.CommissionPage),
      },
      {
        path: 'refunds',
        loadComponent: () =>
          import('./components/customer-refunds-page/customer-refunds-page').then(
            (m) => m.CustomerRefundsPage,
          ),
      },
      {
        path: 'vendor-bills',
        loadComponent: () =>
          import('./components/vendor-bills-page/vendor-bills-page').then((m) => m.VendorBillsPage),
      },
      {
        path: 'cash-deposits',
        loadComponent: () =>
          import('./components/cash-deposits-page/cash-deposits-page').then(
            (m) => m.CashDepositsPage,
          ),
      },
      {
        path: 'payouts',
        loadComponent: () =>
          import('./components/seller-payouts-page/seller-payouts-page').then(
            (m) => m.SellerPayoutsPage,
          ),
      },
      {
        path: 'reviews',
        loadComponent: () =>
          import('./components/master-reviews-page/master-reviews-page').then(
            (m) => m.MasterReviewsPage,
          ),
      },
      {
        path: 'vendors',
        loadComponent: () =>
          import('./components/vendors-page/vendors-page').then((m) => m.VendorsPage),
      },
    ],
  },
];
