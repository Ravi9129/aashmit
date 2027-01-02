import { SellerCompany } from '../models/seller-company.model';

/** A store for tests, as the API sends it. */
export const sampleCompany = (changes: Partial<SellerCompany> = {}): SellerCompany => ({
  sellerId: 2,
  slug: 'meera-crafts',
  storeName: 'Meera Crafts',
  contactName: 'Meera',
  phone: '9876543210',
  email: 'seller@aasmit.test',
  gstin: '',
  pickupAddress: '12 Test Road, Jaipur',
  departmentIds: [1],
  status: 'approved',
  statusReason: '',
  isOwnStore: false,
  isAway: false,
  ...changes,
});
