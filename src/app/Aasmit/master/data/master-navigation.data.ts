import { ConsoleLink } from '@shared/models/console-link.model';

/** Menu of the master area. Staff see only the parts the owner chose for them. */
export const MASTER_LINKS: ConsoleLink[] = [
  { icon: 'chart', label: 'Overview', path: '/master' },
  { icon: 'chart', label: 'Reports', path: '/master/reports' },
  { icon: 'bag', label: 'Orders', path: '/master/orders' },
  { icon: 'returns', label: 'Returns', path: '/master/returns' },
  { icon: 'users', label: 'Customers', path: '/master/customers' },
  { icon: 'heart', label: 'Support', path: '/master/support' },
  { icon: 'tag', label: 'Products', path: '/master/products' },
  { icon: 'check', label: 'Brands', path: '/master/brands' },
  { icon: 'star', label: 'Reviews', path: '/master/reviews' },
  { icon: 'store', label: 'Sellers', path: '/master/sellers' },
  { icon: 'box', label: 'Vendors and stock', path: '/master/vendors' },
  { icon: 'box', label: 'Stock to order', path: '/master/stock-planning' },
  { icon: 'cash', label: 'Customer refunds', path: '/master/refunds' },
  { icon: 'cash', label: 'Seller payouts', path: '/master/payouts' },
  { icon: 'cash', label: 'Vendor bills', path: '/master/vendor-bills' },
  { icon: 'truck', label: 'COD deposits', path: '/master/cash-deposits' },
  { icon: 'chart', label: 'Commission', path: '/master/commission' },
  { icon: 'tag', label: 'Coupons', path: '/master/coupons' },
  { icon: 'cash', label: 'Deals', path: '/master/deals' },
  { icon: 'star', label: 'Banners', path: '/master/banners' },
  { icon: 'pin', label: 'Delivery areas', path: '/master/areas' },
  { icon: 'settings', label: 'Marketplace control', path: '/master/control' },
  { icon: 'users', label: 'Staff access', path: '/master/staff' },
  { icon: 'check', label: 'Activity log', path: '/master/activity' },
];
