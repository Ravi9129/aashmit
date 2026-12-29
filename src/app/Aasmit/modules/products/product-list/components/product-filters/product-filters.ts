import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CategoryMenuService } from '@modules/products/categories/services/category-menu.service';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { Category } from '@shared/models/product.model';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';

/** The rest is on the page of all categories. */
const MAX_DEPARTMENTS = 5;

/** Filters live in the address, so a filtered list can be shared or bookmarked. */
@Component({
  selector: 'app-product-filters',
  imports: [ProductPicture, RouterLink, RouterLinkActive],
  templateUrl: './product-filters.html',
  styleUrl: './product-filters.css',
})
export class ProductFilters {
  private readonly categoryMenu = inject(CategoryMenuService);
  private readonly router = inject(Router);

  readonly categories = input.required<readonly Category[]>();
  readonly count = input.required<number>();
  readonly sort = input.required<ProductSort>();
  protected readonly sorts = PRODUCT_SORTS;

  protected readonly departments = computed(() => [
    { label: 'All products', path: '/products' },
    ...this.categoryMenu.menus().slice(0, MAX_DEPARTMENTS),
  ]);
  protected readonly path = categoryPath;

  protected changeSort(sort: string): void {
    void this.router.navigate([], {
      queryParams: { sort: sort === 'featured' ? null : sort },
      queryParamsHandling: 'merge',
    });
  }
}
