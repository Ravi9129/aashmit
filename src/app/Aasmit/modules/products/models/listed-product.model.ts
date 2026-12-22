import { Product } from '@shared/models/product.model';

export type ListingStatus = 'in-review' | 'live' | 'rejected' | 'hidden';

/** A product together with where it stands before shoppers can see it. */
export interface ListedProduct extends Product {
  status: ListingStatus;
  statusReason?: string;
}
