/** What a seller fills in to start a deal. */
export interface DealStart {
  productId: number;
  price: number;
  /** ISO date and time. */
  endsAt: string;
}
