/** One colour and size that will run out soon. */
export interface StockNeed {
  productId: number;
  productName: string;
  productVariantId: number;
  color: string;
  size: string | null;
  stock: number;
  /** Pieces sold in the last 30 days. */
  sold: number;
  /** Ordered from vendors, but not received. */
  onTheWay: number;
  /** Days until it is sold out. Null when nothing was sold. */
  daysLeft: number | null;
  suggested: number;
}
