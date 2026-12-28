/** A shopper who follows a store. */
export interface StoreFollow {
  /** Customer and seller together, so nobody follows twice. */
  id: string;
  customerId: string;
  sellerId: string;
}
