import { Product, ProductVariant } from '@shared/models/product.model';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

/** What is saved in the browser: prices always come from the catalogue. */
export interface StoredCartLine {
  productId: string;
  variantId: string;
  quantity: number;
}
