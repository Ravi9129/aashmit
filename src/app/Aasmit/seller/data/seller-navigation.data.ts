import { ConsoleLink } from '@shared/models/console-link.model';

export const SELLER_LINKS: ConsoleLink[] = [
  { icon: 'chart', label: 'Overview', path: '/seller' },
  { icon: 'tag', label: 'Products', path: '/seller/products' },
  { icon: 'eye', label: 'Listing quality', path: '/seller/listing-quality' },
  { icon: 'cash', label: 'Deals', path: '/seller/deals' },
  { icon: 'tag', label: 'Coupons', path: '/seller/coupons' },
  { icon: 'star', label: 'Promoted products', path: '/seller/promotions' },
  { icon: 'box', label: 'Stock', path: '/seller/stock' },
  { icon: 'bag', label: 'Orders', path: '/seller/orders' },
  { icon: 'check', label: 'Pack orders', path: '/seller/packing' },
  { icon: 'returns', label: 'Returns', path: '/seller/returns' },
  { icon: 'chart', label: 'Return reasons', path: '/seller/return-reasons' },
  { icon: 'check', label: 'Brands', path: '/seller/brands' },
  { icon: 'star', label: 'Reviews and questions', path: '/seller/feedback' },
  { icon: 'cash', label: 'Payments', path: '/seller/payments' },
  { icon: 'chart', label: 'Reports', path: '/seller/reports' },
  { icon: 'star', label: 'Performance', path: '/seller/performance' },
  { icon: 'heart', label: 'Support', path: '/seller/support' },
  { icon: 'store', label: 'Store details', path: '/seller/store' },
];
