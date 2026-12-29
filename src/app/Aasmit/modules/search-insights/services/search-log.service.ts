import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { SearchLog } from '../models/search-log.model';

/** Counts searches, so the team sees what shoppers want and cannot find. */
@Injectable({ providedIn: 'root' })
export class SearchLogService {
  private readonly records = inject(LocalCollectionService).open<SearchLog>('search-log', []);

  /** Searches without a result first, then the most frequent. */
  readonly searches = computed(() =>
    [...this.records.all()].sort(
      (a, b) => Number(a.found > 0) - Number(b.found > 0) || b.count - a.count,
    ),
  );

  add(query: string, found: number): void {
    const id = query.trim().toLowerCase().slice(0, 80);
    if (!id) return;
    const count = (this.records.find(id)?.count ?? 0) + 1;
    this.records.save({ id, count, found, lastOn: new Date().toISOString() });
  }
}
