import { Category, Product } from '@shared/models/product.model';

export interface ColorDraft {
  name: string;
  /** Hex colour, used for the drawing and the small colour dot. */
  color: string;
  /** One photo address on each line. */
  photos: string;
  spinPhotos: string;
}

/** Values of the product form, before they become a Product. */
export interface ProductDraft {
  name: string;
  categorySlug: string;
  brandId: string;
  price: number;
  /** 0 when there is no earlier price. */
  compareAtPrice: number;
  description: string;
  /** One on each line. */
  highlights: string;
  /** One on each line, as "Fabric: Cotton". */
  details: string;
  /** Separated by commas. Empty when the product has no sizes. */
  sizes: string;
  colors: ColorDraft[];
  /** Stock for options that are new. */
  startingStock: number;
  cashOnDelivery: boolean;
}

export interface DraftOwner {
  sellerId: string;
  category: Category;
  /** The product being edited. */
  product?: Product;
}
