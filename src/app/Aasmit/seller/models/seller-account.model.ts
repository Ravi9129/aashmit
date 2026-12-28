import { Department } from '@shared/models/product.model';

export type SellerStatus = 'in-review' | 'approved' | 'rejected' | 'suspended';

/** What a seller fills in. PAN and bank details are added with the secure backend. */
export interface SellerDetails {
  storeName: string;
  contactName: string;
  phone: string;
  email: string;
  gstin: string;
  pickupAddress: string;
  departments: Department[];
}

export interface SellerAccount extends SellerDetails {
  id: string;
  status: SellerStatus;
  /** Why the master team rejected or suspended the account. */
  statusReason?: string;
  /** The master team stopped cash on delivery for this seller. */
  cashOnDeliveryBlocked?: boolean;
  /** The seller took the store off sale for a while. */
  isAway?: boolean;
  /** ISO date. */
  appliedOn: string;
}
