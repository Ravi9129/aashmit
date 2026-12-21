import { Account } from '../models/account.model';

/** Sample account shown until sign-in and the orders API are ready. */
export const SAMPLE_ACCOUNT: Account = {
  orders: [
    { id: 'SAMPLE-1003', placedOn: '2026-12-18', itemCount: 2, total: 2698, status: 'Processing' },
    { id: 'SAMPLE-1002', placedOn: '2026-12-09', itemCount: 1, total: 1599, status: 'Shipped' },
    { id: 'SAMPLE-1001', placedOn: '2026-11-21', itemCount: 3, total: 3097, status: 'Delivered' },
  ],
};
