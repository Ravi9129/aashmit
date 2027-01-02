import { Product } from '@shared/models/product.model';

/** A collection as shoppers see it. */
export interface StoreCollection {
  /** Used in the address. */
  slug: string;
  name: string;
  description: string;
  products: Product[];
}
