/** What a vendor or the master team fills in. */
export interface VendorDetails {
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
}

/** A supplier who makes or sends goods for our own store. Shoppers never see vendors. */
export interface Vendor extends VendorDetails {
  vendorId: number;
  /** The vendor can open the vendor area. */
  hasSignIn: boolean;
  isActive: boolean;
}
