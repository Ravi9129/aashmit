import { computed, inject, Injectable } from '@angular/core';
import { Category, Department, Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { toSlug } from '@shared/utils/create-id';
import { SIZE_GUIDES } from '../../size-guide/data/size-guide.data';
import { SizeGuideTable } from '../../size-guide/models/size-guide.model';
import { CATEGORIES, DEPARTMENTS } from '../data/categories.data';
import {
  CategoryDraft,
  CategoryRecord,
  DepartmentDraft,
  DepartmentRecord,
} from '../models/category-record.model';

const NAME_PROBLEM = 'Write the name in English letters or numbers.';

/** Departments and their categories. The master team adds as many as it needs. */
@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly departmentRecords = inject(LocalCollectionService).open<DepartmentRecord>(
    'departments',
    DEPARTMENTS.map((department) => ({ ...department, id: department.slug, isActive: true })),
  );
  private readonly categoryRecords = inject(LocalCollectionService).open<CategoryRecord>(
    'categories',
    CATEGORIES.map((category) => ({ ...category, id: category.slug, isActive: true })),
  );

  /** Also those that are off, for the master team. */
  readonly allDepartments = this.departmentRecords.all;
  readonly allCategories = this.categoryRecords.all;

  readonly departments = computed<readonly Department[]>(() =>
    this.allDepartments().filter(({ isActive }) => isActive),
  );
  readonly categories = computed<readonly Category[]>(() => {
    const slugs = new Set(this.departments().map(({ slug }) => slug));
    return this.allCategories().filter(
      ({ department, isActive }) => isActive && slugs.has(department),
    );
  });

  departmentBySlug(slug: string | undefined): Department | undefined {
    return this.departments().find((department) => department.slug === slug);
  }

  categoryBySlug(slug: string | undefined): Category | undefined {
    return this.categories().find((category) => category.slug === slug);
  }

  sizeGuideOf({ categorySlug }: Pick<Product, 'categorySlug'>): SizeGuideTable | undefined {
    return SIZE_GUIDES[this.categoryBySlug(categorySlug)?.sizeGuide ?? ''];
  }

  /** Returns a message when it cannot be saved. */
  saveDepartment({ slug, ...draft }: DepartmentDraft): string | null {
    const earlier = slug ? this.departmentRecords.find(slug) : undefined;
    const id = earlier?.id ?? toSlug(draft.label);
    if (!id) return NAME_PROBLEM;
    if (!earlier && this.departmentRecords.find(id)) return 'This department is already there.';
    this.departmentRecords.save({ isActive: true, ...earlier, ...draft, id, slug: id });
    return null;
  }

  /** Returns a message when it cannot be saved. */
  saveCategory({ slug, ...draft }: CategoryDraft): string | null {
    const earlier = slug ? this.categoryRecords.find(slug) : undefined;
    const id = earlier?.id ?? this.newCategoryId(draft);
    if (!id) return NAME_PROBLEM;
    if (!earlier && this.categoryRecords.find(id)) return 'This category is already there.';
    this.categoryRecords.save({ isActive: true, ...earlier, ...draft, id, slug: id });
    return null;
  }

  setDepartmentActive(slug: string, isActive: boolean): void {
    this.departmentRecords.update(slug, { isActive });
  }

  setCategoryActive(slug: string, isActive: boolean): void {
    this.categoryRecords.update(slug, { isActive });
  }

  /** Two departments can both have, for example, shoes. */
  private newCategoryId({ label, department }: CategoryDraft): string {
    const id = toSlug(label);
    const other = this.categoryRecords.find(id);
    return other && other.department !== department ? `${department}-${id}` : id;
  }
}
