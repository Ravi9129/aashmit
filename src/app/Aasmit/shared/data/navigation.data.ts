import { NavGroup, NavLink } from '../models/navigation.model';

/** The menus of the departments come from CategoryMenuService. */
export const PRIMARY_LINKS: NavLink[] = [
  { label: 'All products', path: '/products' },
  { label: 'Offers', path: '/offers' },
  { label: 'Help', path: '/faq' },
];

/** Small links above the navbar. */
export const TOP_LINKS: NavLink[] = [
  { label: 'Track your order', path: '/track-order' },
  { label: 'Gift finder', path: '/gift-finder' },
  { label: 'Compare products', path: '/compare' },
  { label: 'Sell on Aasmit', path: '/seller/register' },
];

export const HELP_GROUPS: NavGroup[] = [
  {
    heading: 'Help',
    links: [
      { label: 'My account', path: '/dashboard' },
      { label: 'Track your order', path: '/track-order' },
      { label: 'Gift cards', path: '/gift-cards' },
      { label: 'Gift finder', path: '/gift-finder' },
      { label: 'Shipping', path: '/faq', fragment: 'shipping' },
      { label: 'Returns and exchanges', path: '/faq', fragment: 'returns' },
      { label: 'FAQs', path: '/faq' },
      { label: 'Contact us', path: '/contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Style guide', path: '/style-guide' },
      { label: 'Collections', path: '/collections' },
      { label: 'Bulk orders', path: '/bulk-order' },
      { label: 'All categories', path: '/categories' },
      { label: 'Brands', path: '/brands' },
      { label: 'Sell on Aasmit', path: '/seller/register' },
      { label: 'Seller sign in', path: '/seller/sign-in' },
      { label: 'Privacy policy', path: '/privacy-policy' },
      { label: 'Terms and conditions', path: '/terms-and-conditions' },
      { label: 'All pages', path: '/sitemap' },
    ],
  },
];
