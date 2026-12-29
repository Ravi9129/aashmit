import { ConsoleLink } from '@shared/models/console-link.model';

export const VENDOR_LINKS: ConsoleLink[] = [
  { icon: 'chart', label: 'Overview', path: '/vendor' },
  { icon: 'box', label: 'Purchase orders', path: '/vendor/orders' },
  { icon: 'tag', label: 'Price list', path: '/vendor/prices' },
  { icon: 'cash', label: 'Payments', path: '/vendor/payments' },
  { icon: 'heart', label: 'Support', path: '/vendor/support' },
  { icon: 'store', label: 'Company details', path: '/vendor/company' },
];
