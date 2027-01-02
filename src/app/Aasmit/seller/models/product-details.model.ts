import { ProductDetail } from '@shared/models/product.model';
import { ColorDraft } from './product-draft.model';

/** A product as the API saves it. */
export interface ProductDetails {
  name: string;
  categoryId: number;
  brandId: number;
  price: number;
  compareAtPrice: number | null;
  hsnCode: string | null;
  gstPercent: number | null;
  description: string;
  highlights: string[];
  details: ProductDetail[];
  badge: string | null;
  isCashOnDeliveryAllowed: boolean;
  colors: ColorDraft[];
  sizes: string[];
  startingStock: number;
}
