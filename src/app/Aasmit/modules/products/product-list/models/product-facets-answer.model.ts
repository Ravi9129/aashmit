interface FacetAnswer {
  value: string;
  label: string;
  productCount: number;
  colorCode: string | null;
}

/** Choices beside a list, as the API counts them. */
export interface ProductFacetsAnswer {
  brands: FacetAnswer[];
  colors: FacetAnswer[];
  sizes: FacetAnswer[];
  prices: FacetAnswer[];
  discounts: FacetAnswer[];
  ratings: FacetAnswer[];
  inStockCount: number;
}
