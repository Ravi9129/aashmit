import { Coupon } from '../models/coupon.model';

/** Sample coupons, also shown as offers on the home page. */
export const SAMPLE_COUPONS: Coupon[] = [
  {
    id: 'AASMIT10',
    kind: 'percent',
    value: 10,
    minimumOrder: 1499,
    maximumDiscount: 500,
    isActive: true,
  },
  {
    id: 'SHINE150',
    kind: 'amount',
    value: 150,
    minimumOrder: 1299,
    maximumDiscount: 0,
    department: 'jewellery',
    isActive: true,
  },
];
