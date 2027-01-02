import { SellerCompany } from './seller-company.model';

/** A seller as the master team sees it. */
export interface SellerAccount extends SellerCompany {
  /** The master team stopped cash on delivery for this seller. */
  isCashOnDeliveryBlocked: boolean;
  appliedAt: string;
}
