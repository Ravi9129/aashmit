import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { departmentPath } from '@modules/products/categories/utils/category-path';
import { PromotionService } from '@modules/promotions/services/promotion.service';
import { Drawer } from '@shared/components/drawer/drawer';
import { PageHeader } from '@shared/components/page-header/page-header';
import { NavLink } from '@shared/models/navigation.model';
import { Category, Product } from '@shared/models/product.model';
import { PageSeoService } from '@shared/services/page-seo.service';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';
import { ProductFacetService } from '../../services/product-facet.service';
import { ProductFilterService } from '../../services/product-filter.service';
import { CategoryLinks } from '../category-links/category-links';
import { ChosenFilters } from '../chosen-filters/chosen-filters';
import { FilterPanel } from '../filter-panel/filter-panel';
import { ProductSortMenu } from '../product-sort/product-sort';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';

const PAGE_SIZE = 24;

/** Heading, filters and product grid, used by the products, category and brand pages. */
@Component({
  selector: 'app-product-listing',
  imports: [
    CategoryLinks,
    ChosenFilters,
    Drawer,
    FilterPanel,
    PageHeader,
    ProductGrid,
    ProductSortMenu,
    RouterLink,
  ],
  templateUrl: './product-listing.html',
  styleUrl: './product-listing.css',
})
export class ProductListing {
  private readonly productFilter = inject(ProductFilterService);
  private readonly productFacet = inject(ProductFacetService);
  private readonly promotion = inject(PromotionService);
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
      ...this.productFacet.toFilter(this.facetValues()),
    }),
  );

  /** Every filter except category, search and sort, read from the address. */
  protected readonly facetValues = computed(() => this.productFacet.read(this.params()));
  protected readonly facets = computed(() =>
    this.productFacet.facets(this.categoryProducts(), this.facetValues()),
  );

  /** On small screens the filters open in a side panel. */
  protected readonly isFilterOpen = signal(false);
  protected readonly chosenCount = computed(() =>
    this.facets().reduce((count, { values }) => count + values.length, 0),
  );

  /** More products appear with a button. Any other list starts from the top again. */
  private readonly limit = linkedSignal({
    source: this.visibleProducts,
    computation: () => PAGE_SIZE,
  });
  /** Promoted products come first only when the shopper has not chosen an order. */
  private readonly orderedProducts = computed(() =>
    this.activeSort() === 'featured'
      ? this.promotion.putFirst(this.visibleProducts())
      : this.visibleProducts(),
  );
  protected readonly shownProducts = computed(() => this.orderedProducts().slice(0, this.limit()));
  protected readonly hasMore = computed(() => this.visibleProducts().length > this.limit());

  constructor() {
    const seo = inject(PageSeoService);
    effect(() => seo.describe(`${this.title()} at Aasmit. ${this.description()}`.trim()));
    inject(DestroyRef).onDestroy(() => seo.reset());
  }

  /** Shown when nothing matches, so the page is never a dead end. */
  protected readonly otherProducts = computed(() => this.products().slice(0, 6));

  protected showMore(): void {
    this.limit.update((limit) => limit + PAGE_SIZE);
  }

  /** Choices come from the products of this page, before the other filters. */
  private readonly categoryProducts = computed(() =>
    this.productFilter.apply(this.products(), {
      categorySlug: this.categorySlug(),
      query: this.query(),
    }),
  );

  /** On a category page, the breadcrumb links back to the whole department. */
  protected readonly parents = computed<NavLink[]>(() => {
    const category = this.categories().find((item) => item.slug === this.categorySlug());
    return category ? [{ label: this.heading(), path: departmentPath(category.department) }] : [];
  });

  /** The words describe the whole list, so they are left out for one category or a search. */
  protected readonly intro = computed(() =>
    this.title() === this.heading() ? this.description() : '',
  );

  protected readonly title = computed(() => {
    const query = this.query()?.trim();
    if (query) return `Results for “${query}”`;
    const category = this.categories().find((item) => item.slug === this.categorySlug());
    return category?.label ?? this.heading();
  });
}
