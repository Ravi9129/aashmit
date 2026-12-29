import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { CatalogService } from '../../../catalog/services/catalog.service';
import { ProductPicture } from '../../../product-cards/components/product-picture/product-picture';
import { CategoryService } from '../../services/category.service';
import { categoryPath, departmentPath } from '../../utils/category-path';

/** Every department with its categories, for shoppers. */
@Component({
  selector: 'app-category-list-page',
  imports: [PageHeader, ProductPicture, RouterLink],
  templateUrl: './category-list-page.html',
  styleUrl: './category-list-page.css',
})
export class CategoryListPage {
  private readonly catalog = inject(CatalogService);
  private readonly category = inject(CategoryService);
  protected readonly departments = computed(() =>
    this.category
      .departments()
      .map((department) => ({
        ...department,
        path: departmentPath(department.slug),
        categories: this.catalog
          .filledCategories()
          .filter((category) => category.department === department.slug),
      }))
      .filter(({ categories }) => categories.length),
  );
  protected readonly path = categoryPath;
}
