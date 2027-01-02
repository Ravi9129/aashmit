import { ProductArtwork } from '@shared/models/product.model';

/** What the master team keeps about a department. */
export interface DepartmentRecord {
  departmentId: number;
  slug: string;
  label: string;
  description: string;
  isActive: boolean;
}

export interface CategoryRecord {
  categoryId: number;
  departmentId: number;
  slug: string;
  label: string;
  imageUrl: string | null;
  artwork: ProductArtwork;
  /** Slug of the size guide. */
  sizeGuide: string | null;
  isActive: boolean;
}

/** Form values. */
export type DepartmentDraft = Pick<DepartmentRecord, 'label' | 'description'>;
export type CategoryDraft = Omit<CategoryRecord, 'categoryId' | 'slug' | 'isActive'>;
