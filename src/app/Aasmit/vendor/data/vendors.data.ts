import { PurchaseOrder } from '../models/purchase-order.model';
import { Vendor } from '../models/vendor.model';

export const SAMPLE_VENDORS: Vendor[] = [
  {
    id: 'sample-vendor',
    name: 'Shree Textiles (sample)',
    contactName: 'Sample vendor',
    phone: '9000000003',
    email: 'vendor@example.com',
    address: 'Sample address, Surat, Gujarat 395001',
  },
];

export const SAMPLE_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: 'PO-SAMPLE-1',
    vendorId: 'sample-vendor',
    productId: 'heavyweight-tee',
    variantId: 'maroon-m',
    quantity: 50,
    unitCost: 260,
    neededBy: '2027-01-10',
    status: 'sent',
    createdOn: '2026-12-22',
  },
  {
    id: 'PO-SAMPLE-2',
    vendorId: 'sample-vendor',
    productId: 'heavyweight-tee',
    variantId: 'maroon-m',
    quantity: 30,
    unitCost: 260,
    neededBy: '2026-12-20',
    status: 'received',
    createdOn: '2026-12-10',
  },
];
