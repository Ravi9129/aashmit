import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';

const MAX_SEARCHES = 6;

interface RecentSearch {
  /** The words, in small letters. */
  id: string;
  searchedOn: string;
}

/** Last searches of this browser. */
@Injectable({ providedIn: 'root' })
export class RecentSearchService {
  private readonly records = inject(LocalCollectionService).open<RecentSearch>(
    'recent-searches',
    [],
  );

  /** Newest first. */
  readonly searches = computed(() =>
    [...this.records.all()]
      .sort((a, b) => b.searchedOn.localeCompare(a.searchedOn))
      .map(({ id }) => id),
  );

  add(query: string): void {
    this.records.save({ id: query.toLowerCase(), searchedOn: new Date().toISOString() });
    this.searches()
      .slice(MAX_SEARCHES)
      .forEach((id) => this.records.remove(id));
  }

  clear(): void {
    this.searches().forEach((id) => this.records.remove(id));
  }
}
