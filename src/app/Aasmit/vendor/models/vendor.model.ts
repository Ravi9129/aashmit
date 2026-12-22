/** A supplier who makes or sends goods for our own store. Shoppers never see vendors. */
export interface Vendor {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
}
