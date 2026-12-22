import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';
import { NavLink } from '@shared/models/navigation.model';
import { Category, Product } from '@shared/models/product.model';
import { PRODUCT_SORTS, ProductFilter, ProductSort } from '../../models/product-filter.model';
import { ProductFilterService } from '../../services/product-filter.service';
import { ProductFacets } from '../product-facets/product-facets';
import { ProductFilters } from '../product-filters/product-filters';
import { ProductGrid } from '../product-grid/product-grid';

/** Heading, filters and product grid, used by the products, clothing, jewellery and brand pages. */
@Component({
  selector: 'app-product-listing',
  imports: [PageHeader, ProductFacets, ProductFilters, ProductGrid, RouterLink],
  templateUrl: './product-listing.html',
  styleUrl: './product-listing.css',
})
export class ProductListing {
  private readonly productFilter = inject(ProductFilterService);
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);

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
      ...this.facets(),
    }),
  );

  /** Every filter except category, search and sort, read from the address. */
  protected readonly facets = computed<ProductFilter>(() => {
    const params = this.params();
    return {
      brandId: params?.get('brand') ?? undefined,
      color: params?.get('color') ?? undefined,
      size: params?.get('size') ?? undefined,
      priceUpTo: Number(params?.get('price')) || undefined,
      minimumRating: Number(params?.get('rating')) || undefined,
      inStockOnly: params?.get('stock') === 'in',
    };
  });

  /** Choices come from the products of this page, before the other filters. */
  protected readonly categoryProducts = computed(() =>
    this.productFilter.apply(this.products(), {
      categorySlug: this.categorySlug(),
      query: this.query(),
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
