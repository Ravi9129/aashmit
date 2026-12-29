import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { CatalogService } from '../../../catalog/services/catalog.service';
import { ProductListing } from '../../../product-list/components/product-listing/product-listing';
import { CategoryService } from '../../services/category.service';

/** One page for every department and category. Inputs are filled by the router from the address. */
@Component({
  selector: 'app-category-page',
  imports: [EmptyState, PageHeader, ProductListing, RouterLink],
  templateUrl: './category-page.html',
  styleUrl: './category-page.css',
})
export class CategoryPage {
  private readonly categories = inject(CategoryService);
  protected readonly catalog = inject(CatalogService);

  readonly department = input.required<string>();
  readonly category = input<string>();
  readonly sort = input<string>();

  private readonly activeCategory = computed(() => this.categories.categoryBySlug(this.category()));
  /** Undefined when the address does not exist or is turned off. */
  protected readonly activeDepartment = computed(() =>
    !this.category() || this.activeCategory()?.department === this.department()
      ? this.categories.departmentBySlug(this.department())
      : undefined,
  );
  protected readonly siblings = computed(() =>
    this.catalog.filledCategories().filter(({ department }) => department === this.department()),
  );

  constructor() {
    const title = inject(Title);
    effect(() => {
      const shown = this.activeDepartment() && (this.activeCategory() ?? this.activeDepartment());
      title.setTitle(`${shown?.label ?? 'Category not found'} | Aasmit`);
    });
  }
}
