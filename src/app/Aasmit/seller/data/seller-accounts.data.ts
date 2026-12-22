import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { SellerAccount } from '../models/seller-account.model';

/** Our own store, plus sample sellers to try the marketplace with. */
export const SELLER_ACCOUNTS: SellerAccount[] = [
  {
    id: OWN_SELLER_ID,
    storeName: 'Aasmit',
    contactName: 'Aasmit store team',
    phone: '',
    email: 'support@example.com',
    gstin: '',
    pickupAddress: '[Warehouse address]',
    departments: ['clothing', 'jewellery'],
    status: 'approved',
    appliedOn: '2026-12-21',
  },
  {
    id: 'meera-crafts',
    storeName: 'Meera Crafts (sample)',
    contactName: 'Sample seller',
    phone: '9000000001',
    email: 'seller@example.com',
    gstin: '',
    pickupAddress: 'Sample address, Jaipur, Rajasthan 302001',
    departments: ['jewellery'],
    status: 'approved',
    appliedOn: '2026-12-22',
  },
  {
    id: 'north-loom',
    storeName: 'North Loom (sample)',
    contactName: 'Sample applicant',
    phone: '9000000002',
    email: 'applicant@example.com',
    gstin: '',
    pickupAddress: 'Sample address, Ludhiana, Punjab 141001',
    departments: ['clothing'],
    status: 'in-review',
    appliedOn: '2026-12-23',
  },
];
