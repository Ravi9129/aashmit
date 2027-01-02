import { computed, inject, Injectable, Signal } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { rupees } from '@shared/utils/rupees';
import { SearchAnswer } from '../models/search-answer.model';
import { SearchSuggestion } from '../models/search-suggestion.model';
import { RecentSearchService } from './recent-search.service';

const PATH = '/store/search';

/** Categories, brands and products that match while the shopper types. */
@Injectable({ providedIn: 'root' })
export class SearchSuggestionService {
  private readonly api = inject(ApiClient);
  private readonly catalog = inject(CatalogService);
  private readonly recentSearch = inject(RecentSearchService);

  /** Recent searches when nothing is typed. `undefined` means the field is closed. */
  suggestions(words: () => string | undefined): Signal<SearchSuggestion[]> {
    const answer = this.api.load<SearchAnswer, SearchAnswer | null>(
      () => (words() ? { path: PATH, query: { words: words() } } : undefined),
      null,
    );
    return computed(() => {
      const typed = words();
      if (typed === undefined) return [];
      return typed ? this.read(answer.value()) : this.recent();
    });
  }

  /** Counted by the API, so the team sees what shoppers want. A failure is not worth a message. */
  count(words: string): void {
    void this.api.send(this.api.post(PATH, { words })).catch(() => undefined);
  }

  private recent(): SearchSuggestion[] {
    return this.recentSearch.searches().map((search) => ({
      label: search,
      hint: 'Recent search',
      path: '/products',
      queryParams: { q: search },
    }));
  }

  private read(answer: SearchAnswer | null): SearchSuggestion[] {
    if (!answer) return [];
    return [
      ...answer.categories.flatMap(({ slug, label }) => {
        const category = this.catalog.categoryBySlug(slug);
        return category ? [{ label, hint: 'Category', path: categoryPath(category) }] : [];
      }),
      ...answer.brands.map(({ slug, name }) => ({
        label: name,
        hint: 'Brand',
        path: `/brands/${slug}`,
      })),
      ...answer.products.map(({ slug, name, price }) => ({
        label: name,
        hint: `${rupees(price)}`,
        path: `/products/${slug}`,
      })),
    ];
  }
}
