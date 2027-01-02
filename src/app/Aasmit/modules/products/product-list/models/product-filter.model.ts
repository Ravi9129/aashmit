export const PRODUCT_SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'rating', label: 'Best rated' },
] as const;

export type ProductSort = (typeof PRODUCT_SORTS)[number]['value'];

/** From the first price up to and including the second one, in rupees. */
export interface PriceRange {
  from: number;
  to: number;
}

/** An empty list means no limit. A product must match one value of every list. */
export interface ProductFilter {
  categorySlug?: string;
  query?: string;
  brandIds?: readonly string[];
  colors?: readonly string[];
  sizes?: readonly string[];
  priceRanges?: readonly PriceRange[];
  minimumRating?: number;
  /** In percent. */
  minimumDiscount?: number;
  inStockOnly?: boolean;
  sort?: ProductSort;
}
