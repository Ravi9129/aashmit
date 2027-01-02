import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import {
  CategoryDraft,
  CategoryRecord,
  DepartmentDraft,
  DepartmentRecord,
} from '../models/category-record.model';

const DEPARTMENTS = '/master/departments';
const CATEGORIES = '/master/categories';

/** Departments and their categories, for the master team. Shoppers use CatalogService. */
@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly api = inject(ApiClient);

  departments(): ApiData<DepartmentRecord[]> {
    return this.api.load<DepartmentRecord[]>(() => DEPARTMENTS, []);
  }

  categories(): ApiData<CategoryRecord[]> {
    return this.api.load<CategoryRecord[]>(() => CATEGORIES, []);
  }

  addDepartment(draft: DepartmentDraft): Promise<void> {
    return this.api.send(this.api.post(DEPARTMENTS, { ...draft, isActive: true }));
  }

  changeDepartment(
    department: DepartmentRecord,
    changes: Partial<DepartmentRecord>,
  ): Promise<void> {
    const { departmentId, label, description, isActive } = { ...department, ...changes };
    return this.api.send(
      this.api.put(`${DEPARTMENTS}/${departmentId}`, { label, description, isActive }),
    );
  }

  addCategory(draft: CategoryDraft): Promise<void> {
    return this.api.send(this.api.post(CATEGORIES, { ...draft, isActive: true }));
  }

  changeCategory(category: CategoryRecord, changes: Partial<CategoryRecord>): Promise<void> {
    const { categoryId, ...body } = { ...category, ...changes };
    return this.api.send(this.api.put(`${CATEGORIES}/${categoryId}`, body));
  }
}
