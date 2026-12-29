import { Category, Department } from '@shared/models/product.model';

/** What the master team keeps about a department. The id is the slug. */
export interface DepartmentRecord extends Department {
  id: string;
  isActive: boolean;
}

export interface CategoryRecord extends Category {
  id: string;
  isActive: boolean;
}

/** Form values. Without a slug it is a new one. */
export type DepartmentDraft = Omit<Department, 'slug'> & { slug?: string };
export type CategoryDraft = Omit<Category, 'slug'> & { slug?: string };
