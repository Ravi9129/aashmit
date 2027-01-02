/** Ready choices for common jobs. The names are the rights of the API. */
export const STAFF_TEMPLATES: { label: string; sections: string[] }[] = [
  { label: 'Orders', sections: ['orders', 'returns', 'support'] },
  {
    label: 'Products',
    sections: ['products', 'brands', 'reviews', 'vendors', 'stock-planning'],
  },
  {
    label: 'Accounts',
    sections: ['refunds', 'payouts', 'vendor-bills', 'cash-deposits', 'reports'],
  },
];
