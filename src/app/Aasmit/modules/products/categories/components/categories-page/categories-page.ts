import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { CatalogService } from '../../../catalog/services/catalog.service';
import {
  CategoryDraft,
  CategoryRecord,
  DepartmentDraft,
  DepartmentRecord,
} from '../../models/category-record.model';
import { CategoryService } from '../../services/category.service';
import { CategoryEditor } from '../category-editor/category-editor';
import { CategoryTable } from '../category-table/category-table';
import { DepartmentEditor } from '../department-editor/department-editor';
import { SizeGuideEditor } from '../../../size-guide/components/size-guide-editor/size-guide-editor';

/** The master team adds, changes and hides departments and categories here. */
@Component({
  selector: 'app-categories-page',
  imports: [
    CategoryEditor,
    CategoryTable,
    ConsolePage,
    DepartmentEditor,
    SizeGuideEditor,
    ToggleField,
  ],
  templateUrl: './categories-page.html',
  styleUrl: './categories-page.css',
})
export class CategoriesPage {
  private readonly category = inject(CategoryService);
  private readonly productCounts = inject(CatalogService).productCounts;

  protected readonly allDepartments = this.category.departments();
  protected readonly allCategories = this.category.categories();
  protected readonly action = new ApiAction();
  protected readonly query = signal('');
  protected readonly editedDepartment = signal<DepartmentRecord | undefined>(undefined);
  protected readonly editedCategory = signal<CategoryRecord | undefined>(undefined);

  /** Departments with their categories. A search leaves out those without a match. */
  protected readonly departments = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.allDepartments
      .value()
      .map((department) => ({
        department,
        categories: this.allCategories
          .value()
          .filter(
            ({ departmentId, label }) =>
              departmentId === department.departmentId && label.toLowerCase().includes(query),
          )
          .map((item) => ({ ...item, productCount: this.productCounts().get(item.slug) ?? 0 })),
      }))
      .filter(({ categories }) => !query || categories.length);
  });

  protected setDepartmentActive(department: DepartmentRecord, isActive: boolean): Promise<boolean> {
    return this.save(() => this.category.changeDepartment(department, { isActive }));
  }

  protected setCategoryActive({ categoryId, isActive }: CategoryRecord): Promise<boolean> {
    const category = this.allCategories.value().find((item) => item.categoryId === categoryId)!;
    return this.save(() => this.category.changeCategory(category, { isActive }));
  }

  protected edit(category: CategoryRecord, form: HTMLElement): void {
    this.editedCategory.set(category);
    form.scrollIntoView?.({ block: 'start' });
  }

  protected async saveDepartment(draft: DepartmentDraft, editor: DepartmentEditor): Promise<void> {
    const edited = this.editedDepartment();
    const isSaved = await this.save(() =>
      edited ? this.category.changeDepartment(edited, draft) : this.category.addDepartment(draft),
    );
    if (!isSaved) return;
    this.editedDepartment.set(undefined);
    editor.clear();
  }

  protected async saveCategory(draft: CategoryDraft, editor: CategoryEditor): Promise<void> {
    const edited = this.editedCategory();
    const isSaved = await this.save(() =>
      edited ? this.category.changeCategory(edited, draft) : this.category.addCategory(draft),
    );
    if (!isSaved) return;
    this.editedCategory.set(undefined);
    editor.clear();
  }

  private async save(work: () => Promise<void>): Promise<boolean> {
    const isSaved = await this.action.run(work);
    this.allDepartments.reload();
    this.allCategories.reload();
    return isSaved;
  }
}
