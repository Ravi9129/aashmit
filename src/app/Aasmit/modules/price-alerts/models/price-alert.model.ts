export interface PriceAlert {
  id: string;
  customerId: string;
  productId: string;
  /** Price when the shopper asked. */
  price: number;
}
