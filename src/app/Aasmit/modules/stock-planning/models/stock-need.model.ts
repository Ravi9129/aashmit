import { Product, ProductVariant } from '@shared/models/product.model';

/** One colour and size that will run out soon. */
export interface StockNeed {
  product: Product;
  variant: ProductVariant;
  /** Pieces sold in the last 30 days. */
  sold: number;
  /** Ordered from vendors, but not received. */
  onTheWay: number;
  /** Days until it is sold out. Undefined when nothing was sold. */
  daysLeft?: number;
  suggested: number;
}
