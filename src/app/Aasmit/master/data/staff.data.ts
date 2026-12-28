import { StaffMember } from '../models/staff-member.model';

/** Sample staff member for trying limited access. */
export const SAMPLE_STAFF: StaffMember[] = [
  {
    id: 'sample-staff',
    name: 'Order staff (sample)',
    email: 'staff@aasmit.test',
    sections: ['/master/orders', '/master/returns', '/master/support'],
    isActive: true,
  },
];

/** Ready choices for common jobs. */
export const STAFF_TEMPLATES: { label: string; sections: string[] }[] = [
  { label: 'Orders', sections: ['/master/orders', '/master/returns', '/master/support'] },
  {
    label: 'Products',
    sections: [
      '/master/products',
      '/master/brands',
      '/master/reviews',
      '/master/vendors',
      '/master/stock-planning',
    ],
  },
  {
    label: 'Accounts',
    sections: [
      '/master/refunds',
      '/master/payouts',
      '/master/vendor-bills',
      '/master/cash-deposits',
      '/master/reports',
    ],
  },
];
