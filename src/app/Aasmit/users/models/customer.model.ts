import { PostalAddress } from '@modules/orders/models/order.model';

export interface SavedAddress extends PostalAddress {
  customerAddressId: number;
}

export interface CustomerProfile {
  fullName: string;
  /** Used to sign in, so it does not change here. */
  email: string;
  phone: string;
}
