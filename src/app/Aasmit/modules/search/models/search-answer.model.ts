import { ProductCardAnswer } from '@modules/products/catalog/models/product-answer.model';

/** What fits to the typed words, as the API sends it. */
export interface SearchAnswer {
  categories: { slug: string; label: string }[];
  brands: { slug: string; name: string }[];
  products: ProductCardAnswer[];
}
