import { Component, computed, inject, signal } from '@angular/core';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { Category, Department } from '@shared/models/product.model';
import { ListedProductService } from '../../../catalog/services/listed-product.service';
import { CategoryDraft, DepartmentDraft } from '../../models/category-record.model';
import { CategoryService } from '../../services/category.service';
import { CategoryEditor } from '../category-editor/category-editor';
import { CategoryTable } from '../category-table/category-table';
import { DepartmentEditor } from '../department-editor/department-editor';

/** The master team adds, changes and hides departments and categories here. */
@Component({
  selector: 'app-categories-page',
  imports: [CategoryEditor, CategoryTable, ConsolePage, DepartmentEditor, ToggleField],
  templateUrl: './categories-page.html',
  styleUrl: './categories-page.css',
})
export class CategoriesPage {
  private readonly category = inject(CategoryService);
  private readonly listed = inject(ListedProductService);

  protected readonly query = signal('');
  protected readonly problem = signal('');
  protected readonly editedDepartment = signal<Department | undefined>(undefined);
  protected readonly editedCategory = signal<Category | undefined>(undefined);
  protected readonly allDepartments = this.category.allDepartments;

  /** Departments with their categories. A search leaves out those without a match. */
  protected readonly departments = computed(() => {
    const query = this.query().trim().toLowerCase();
    const counts = new Map<string, number>();
    for (const { categorySlug } of this.listed.products()) {
      counts.set(categorySlug, (counts.get(categorySlug) ?? 0) + 1);
    }
    return this.allDepartments()
      .map((department) => ({
        ...department,
        categories: this.category
          .allCategories()
          .filter(
            (item) =>
              item.department === department.slug && item.label.toLowerCase().includes(query),
          )
          .map((item) => ({ ...item, productCount: counts.get(item.slug) ?? 0 })),
      }))
      .filter(({ categories }) => !query || categories.length);
  });

  protected setDepartmentActive(slug: string, isActive: boolean): void {
    this.category.setDepartmentActive(slug, isActive);
  }

  protected setCategoryActive({ slug, isActive }: { slug: string; isActive: boolean }): void {
    this.category.setCategoryActive(slug, isActive);
  }

  protected edit(slug: string, form: HTMLElement): void {
    this.editedCategory.set(this.category.allCategories().find((item) => item.slug === slug));
    form.scrollIntoView?.({ block: 'start' });
  }

  protected saveDepartment(draft: DepartmentDraft, editor: DepartmentEditor): void {
    this.problem.set(this.category.saveDepartment(draft) ?? '');
    if (this.problem()) return;
    this.editedDepartment.set(undefined);
    editor.clear();
  }

  protected saveCategory(draft: CategoryDraft, editor: CategoryEditor): void {
    this.problem.set(this.category.saveCategory(draft) ?? '');
    if (this.problem()) return;
    this.editedCategory.set(undefined);
    editor.clear();
  }
}
