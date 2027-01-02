import { ProductArtwork } from '@shared/models/product.model';

/** A department with something to buy, as the API sends it. */
export interface StoreDepartmentAnswer {
  departmentId: number;
  slug: string;
  label: string;
  description: string;
  categories: {
    categoryId: number;
    slug: string;
    label: string;
    imageUrl: string | null;
    artwork: ProductArtwork;
    sizeGuide: string | null;
    productCount: number;
  }[];
}
