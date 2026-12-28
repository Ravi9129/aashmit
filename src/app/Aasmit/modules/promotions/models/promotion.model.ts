export type PromotionStatus = 'in-review' | 'active' | 'stopped';

/** A product that a seller wants to show first. */
export interface Promotion {
  /** Same as the product id: a product is promoted once. */
  id: string;
  sellerId: string;
  status: PromotionStatus;
  requestedOn: string;
}
