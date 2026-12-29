/** What Aasmit earned from delivered orders, before tax, salaries and courier bills. */
export interface EarningsSummary {
  orders: number;
  /** Products of our own store, after discounts and refunds. */
  ownSales: number;
  commission: number;
  /** Fixed fees of sellers. */
  sellerFees: number;
  /** Delivery, cash and gift packing charges paid by shoppers. */
  charges: number;
  /** Discounts Aasmit gave on products of other sellers. */
  discounts: number;
  /** Good pieces received from vendors. */
  stockCost: number;
  left: number;
}
