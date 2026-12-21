import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { NavLink } from '@shared/models/navigation.model';
import { Category, Product } from '@shared/models/product.model';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';
import { ProductFilterService } from '../../services/product-filter.service';
import { ProductFilters } from '../product-filters/product-filters';
import { ProductGrid } from '../product-grid/product-grid';

/** Heading, filters and product grid, used by the dashboard, clothing and jewellery pages. */
@Component({
  selector: 'app-product-listing',
  imports: [PageHeader, ProductFilters, ProductGrid, RouterLink],
  templateUrl: './product-listing.html',
  styleUrl: './product-listing.css',
})
export class ProductListing {
  private readonly productFilter = inject(ProductFilterService);

  readonly heading = input.required<string>();
  readonly description = input.required<string>();
  readonly products = input.required<readonly Product[]>();
  readonly categories = input.required<readonly Category[]>();
  readonly categorySlug = input<string>();
  readonly query = input<string>();
  readonly sort = input<string>();

  protected readonly activeSort = computed<ProductSort>(
    () => PRODUCT_SORTS.find((option) => option.value === this.sort())?.value ?? 'featured',
  );

  protected readonly visibleProducts = computed(() =>
    this.productFilter.apply(this.products(), {
      categorySlug: this.categorySlug(),
      query: this.query(),
      sort: this.activeSort(),
    }),
  );

  /** On a category page, the breadcrumb links back to the whole department. */
  protected readonly parents = computed<NavLink[]>(() => {
    const category = this.categories().find((item) => item.slug === this.categorySlug());
    return category ? [{ label: this.heading(), path: `/${category.department}` }] : [];
  });

  protected readonly title = computed(() => {
    const query = this.query()?.trim();
    if (query) return `Results for “${query}”`;
    const category = this.categories().find((item) => item.slug === this.categorySlug());
    return category?.label ?? this.heading();
  });
}
