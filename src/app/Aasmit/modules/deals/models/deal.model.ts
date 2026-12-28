/** A lower price for a limited time. */
export interface Deal {
  /** Same as the product id: a product has one deal at a time. */
  id: string;
  sellerId: string;
  price: number;
  /** ISO date and time. */
  endsOn: string;
  isStopped?: boolean;
}
