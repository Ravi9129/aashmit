export type SellerStatus = 'in-review' | 'approved' | 'rejected' | 'suspended';

/** What a seller fills in, for applying and for later changes. */
export interface SellerCompanyDetails {
  storeName: string;
  contactName: string;
  phone: string;
  email: string;
  gstin: string;
  pickupAddress: string;
  departmentIds: number[];
}

/** The store of the signed-in seller. */
export interface SellerCompany extends SellerCompanyDetails {
  sellerId: number;
  slug: string;
  status: SellerStatus;
  /** Why the master team rejected or stopped the store. Empty when there is nothing to say. */
  statusReason: string;
  isOwnStore: boolean;
  /** The seller took the store off sale for a while. */
  isAway: boolean;
}
