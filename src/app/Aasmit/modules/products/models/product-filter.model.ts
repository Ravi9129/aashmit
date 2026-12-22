export const PRODUCT_SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
] as const;

export type ProductSort = (typeof PRODUCT_SORTS)[number]['value'];

export interface ProductFilter {
  categorySlug?: string;
  query?: string;
  brandId?: string;
  color?: string;
  size?: string;
  /** Highest price in rupees. */
  priceUpTo?: number;
  minimumRating?: number;
  inStockOnly?: boolean;
  sort?: ProductSort;
}
