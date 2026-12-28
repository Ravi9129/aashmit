import { rupees } from '@shared/utils/rupees';
import { inject, Injectable } from '@angular/core';
import { BrandService } from '@modules/brands/services/brand.service';
import { CatalogService } from '@modules/products/services/catalog.service';
import { ProductFilterService } from '@modules/products/services/product-filter.service';
import { SearchSuggestion } from '../models/search-suggestion.model';
import { RecentSearchService } from './recent-search.service';

const MAX_PRODUCTS = 5;

/** Categories, brands and products that match while the shopper types. */
@Injectable({ providedIn: 'root' })
export class SearchSuggestionService {
  private readonly catalog = inject(CatalogService);
  private readonly brand = inject(BrandService);
  private readonly productFilter = inject(ProductFilterService);
  private readonly recentSearch = inject(RecentSearchService);

  /** Recent searches when nothing is typed. */
  suggest(text: string): SearchSuggestion[] {
    const query = text.trim().toLowerCase();
    if (!query) {
      return this.recentSearch.searches().map((search) => ({
        label: search,
        hint: 'Recent search',
        path: '/products',
        queryParams: { q: search },
      }));
    }
    const products = this.catalog.products();
    const brandIds = [...new Set(products.map(({ brandId }) => brandId))];
    return [
      ...this.catalog
        .categories()
        .filter(({ label }) => label.toLowerCase().includes(query))
        .map(({ department, slug, label }) => ({
          label,
          hint: 'Category',
          path: `/${department}/${slug}`,
        })),
      ...brandIds
        .flatMap((id) => this.brand.brandById(id) ?? [])
        .filter(({ name }) => name.toLowerCase().includes(query))
        .map(({ id, name }) => ({ label: name, hint: 'Brand', path: `/brands/${id}` })),
      ...this.productFilter
        .apply(products, { query })
        .slice(0, MAX_PRODUCTS)
        .map(({ id, name, price }) => ({
          label: name,
          hint: `${rupees(price)}`,
          path: `/products/${id}`,
        })),
    ];
  }
}
