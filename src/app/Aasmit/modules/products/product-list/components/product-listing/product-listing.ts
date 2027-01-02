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
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { departmentPath } from '@modules/products/categories/utils/category-path';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { Drawer } from '@shared/components/drawer/drawer';
import { PageHeader } from '@shared/components/page-header/page-header';
import { NavLink } from '@shared/models/navigation.model';
import { Category, Product } from '@shared/models/product.model';
import { PageSeoService } from '@shared/services/page-seo.service';
import { ProductFacetsAnswer } from '../../models/product-facets-answer.model';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';
import { ProductScope } from '../../models/product-scope.model';
import { ProductFacetService } from '../../services/product-facet.service';
import { CategoryLinks } from '../category-links/category-links';
import { ChosenFilters } from '../chosen-filters/chosen-filters';
import { FilterPanel } from '../filter-panel/filter-panel';
import { ProductSortMenu } from '../product-sort/product-sort';

const PAGE_SIZE = 24;

/** Heading, filters and product grid, used by the products, category, brand and store pages. */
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
  private readonly productFacet = inject(ProductFacetService);
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);

  readonly heading = input.required<string>();
  readonly description = input.required<string>();
  readonly categories = input.required<readonly Category[]>();
  readonly scope = input<ProductScope>({});
  readonly sort = input<string>();

  protected readonly activeSort = computed<ProductSort>(
    () => PRODUCT_SORTS.find((option) => option.value === this.sort())?.value ?? 'featured',
  );
  /** Every filter except category, search and sort, read from the address. */
  protected readonly facetValues = computed(() => this.productFacet.read(this.params()));

  /** Text, so the same filters never load twice. */
  private readonly filter = computed(() =>
    JSON.stringify({
      ...this.productFacet.toQuery(this.scope(), this.facetValues()),
      sort: this.activeSort(),
    }),
  );
  /** Any other list starts from the first page again. */
  private readonly page = linkedSignal({ source: this.filter, computation: () => 1 });
  protected readonly answer = inject(CatalogService).list(() => ({
    ...JSON.parse(this.filter()),
    page: this.page(),
    pageSize: PAGE_SIZE,
  }));
  /** Earlier pages stay on the screen, and the old list stays until the new one is there. */
  private readonly shown = linkedSignal<
    { filter: string; page: number; answer: { items: Product[]; total: number }; isReady: boolean },
    { filter: string; page: number; items: Product[]; total: number }
  >({
    source: () => ({
      filter: this.filter(),
      page: this.page(),
      answer: this.answer.value(),
      isReady: this.answer.isLoaded() && !this.answer.isLoading(),
    }),
    computation: ({ filter, page, answer, isReady }, previous) => {
      const before = previous?.value ?? { filter: '', page: 0, items: [], total: 0 };
      if (!isReady || (before.filter === filter && before.page === page)) return before;
      const isNextPage = before.filter === filter && page === before.page + 1;
      // A product can move to the next page while somebody is looking.
      const known = new Set(isNextPage ? before.items.map(({ id }) => id) : []);
      const items = answer.items.filter(({ id }) => !known.has(id));
      return {
        filter,
        page,
        items: isNextPage ? [...before.items, ...items] : items,
        total: answer.total,
      };
    },
  });
  protected readonly products = computed(() => this.shown().items);
  protected readonly total = computed(() => this.shown().total);
  protected readonly hasMore = computed(() => this.products().length < this.total());

  private readonly facetAnswer = this.productFacet.load(() => JSON.parse(this.filter()));
  /** The old choices stay while new ones load, so the page does not jump. */
  private readonly lastFacets = linkedSignal<
    ProductFacetsAnswer | null,
    ProductFacetsAnswer | null
  >({
    source: this.facetAnswer.value,
    computation: (answer, previous) => answer ?? previous?.value ?? null,
  });
  protected readonly facets = computed(() =>
    this.productFacet
      .facets(this.lastFacets(), this.facetValues())
      .filter(({ key }) => key !== 'brand' || !this.scope().brand),
  );

  /** On small screens the filters open in a side panel. */
  protected readonly isFilterOpen = signal(false);
  protected readonly chosenCount = computed(() =>
    this.facets().reduce((count, { values }) => count + values.length, 0),
  );

  /** Shown when nothing matches, so the page is never a dead end. */
  protected readonly others = inject(CatalogService).list(() =>
    this.answer.isLoaded() && !this.answer.value().total
      ? { department: this.scope().department, pageSize: 6 }
      : undefined,
  );

  constructor() {
    const seo = inject(PageSeoService);
    effect(() => seo.describe(`${this.title()} at Aasmit. ${this.description()}`.trim()));
    inject(DestroyRef).onDestroy(() => seo.reset());
  }

  protected showMore(): void {
    this.page.update((page) => page + 1);
  }

  /** On a category page, the breadcrumb links back to the whole department. */
  protected readonly parents = computed<NavLink[]>(() => {
    const category = this.category();
    return category ? [{ label: this.heading(), path: departmentPath(category.department) }] : [];
  });
  /** The words describe the whole list, so they are left out for one category or a search. */
  protected readonly intro = computed(() =>
    this.title() === this.heading() ? this.description() : '',
  );
  protected readonly title = computed(() => {
    const words = this.scope().words?.trim();
    return words ? `Results for “${words}”` : (this.category()?.label ?? this.heading());
  });

  private category(): Category | undefined {
    const slug = this.scope().category;
    return slug ? this.categories().find((category) => category.slug === slug) : undefined;
  }
}
