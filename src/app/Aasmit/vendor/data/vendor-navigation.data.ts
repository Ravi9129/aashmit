import { ConsoleLink } from '@shared/models/console-link.model';

export const VENDOR_LINKS: ConsoleLink[] = [
  { icon: 'box', label: 'Purchase orders', path: '/vendor' },
  { icon: 'cash', label: 'Payments', path: '/vendor/payments' },
  { icon: 'heart', label: 'Support', path: '/vendor/support' },
  { icon: 'store', label: 'Company details', path: '/vendor/company' },
];
