import { NavGroup, NavLink, NavMenu } from '../models/navigation.model';

export const NAV_MENUS: NavMenu[] = [
  {
    label: 'Clothing',
    path: '/clothing',
    description: 'Everyday layers, shirts, trousers and matching sets.',
    allLabel: 'View all clothing',
    links: [
      { label: 'Hoodies', path: '/clothing/hoodies' },
      { label: 'Sweatshirts', path: '/clothing/sweatshirts' },
      { label: 'Jackets', path: '/clothing/jackets' },
      { label: 'Shirts', path: '/clothing/shirts' },
      { label: 'T-shirts', path: '/clothing/t-shirts' },
      { label: 'Joggers', path: '/clothing/joggers' },
      { label: 'Chinos', path: '/clothing/chinos' },
      { label: 'Co-ords', path: '/clothing/co-ords' },
    ],
  },
  {
    label: 'Jewellery',
    path: '/jewellery',
    description: 'Artificial necklaces, earrings, rings and bangles.',
    allLabel: 'View all jewellery',
    links: [
      { label: 'Necklaces', path: '/jewellery/necklaces' },
      { label: 'Earrings', path: '/jewellery/earrings' },
      { label: 'Rings', path: '/jewellery/rings' },
      { label: 'Bangles', path: '/jewellery/bangles' },
    ],
  },
];

export const PRIMARY_LINKS: NavLink[] = [
  { label: 'All products', path: '/products' },
  { label: 'Offers', path: '/offers' },
  { label: 'Help', path: '/faq' },
];

/** Small links above the navbar. */
export const TOP_LINKS: NavLink[] = [
  { label: 'Track your order', path: '/track-order' },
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
      { label: 'Brands', path: '/brands' },
      { label: 'Sell on Aasmit', path: '/seller/register' },
      { label: 'Seller sign in', path: '/seller/sign-in' },
      { label: 'Privacy policy', path: '/privacy-policy' },
      { label: 'Terms and conditions', path: '/terms-and-conditions' },
      { label: 'All pages', path: '/sitemap' },
    ],
  },
];

/** Used by the footer and the mobile menu. */
export const SITE_GROUPS: NavGroup[] = [
  ...NAV_MENUS.map((menu) => ({ heading: menu.label, links: menu.links })),
  ...HELP_GROUPS,
];
