import { PostalAddress } from '@modules/orders/models/order.model';

export interface SavedAddress extends PostalAddress {
  id: string;
  customerId: string;
}

export interface CustomerProfile {
  /** Same as the customer id. */
  id: string;
  fullName: string;
  phone: string;
  email: string;
}
