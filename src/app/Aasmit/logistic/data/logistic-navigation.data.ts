import { ConsoleLink } from '@shared/models/console-link.model';

export const LOGISTIC_LINKS: ConsoleLink[] = [
  { icon: 'chart', label: 'Overview', path: '/logistic' },
  { icon: 'truck', label: 'Shipments', path: '/logistic/shipments' },
  { icon: 'returns', label: 'Return pickups', path: '/logistic/pickups' },
  { icon: 'cash', label: 'Cash on delivery', path: '/logistic/cash' },
  { icon: 'pin', label: 'Delivery areas', path: '/logistic/areas' },
  { icon: 'users', label: 'Couriers', path: '/logistic/couriers' },
];
