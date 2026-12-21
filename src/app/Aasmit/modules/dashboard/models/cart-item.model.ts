import { Product } from '@shared/models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

/** What is saved in the browser: prices always come from the catalogue. */
export interface StoredCartLine {
  productId: string;
  quantity: number;
}
