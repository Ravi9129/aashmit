export interface CategoryChoice {
  categoryId: number;
  slug: string;
  label: string;
  departmentLabel: string;
}

export interface BrandChoice {
  brandId: number;
  name: string;
}

/** What the signed-in seller may choose for a product. */
export interface ProductChoices {
  categories: CategoryChoice[];
  brands: BrandChoice[];
}
