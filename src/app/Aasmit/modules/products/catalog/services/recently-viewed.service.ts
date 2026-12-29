import { computed, inject, Injectable } from '@angular/core';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { CatalogService } from './catalog.service';

const MAX_PRODUCTS = 12;

/** Products opened in this browser. */
@Injectable({ providedIn: 'root' })
export class RecentlyViewedService {
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<{ id: string; viewedOn: string }>(
    'recently-viewed',
    [],
  );
  private readonly productIds = computed(() =>
    [...this.records.all()]
      .sort((a, b) => b.viewedOn.localeCompare(a.viewedOn))
      .map(({ id }) => id),
  );

  /** Last opened first. */
  readonly products = computed(() => this.catalog.productsByIds(this.productIds()));

  add(productId: string): void {
    this.records.save({ id: productId, viewedOn: new Date().toISOString() });
    this.productIds()
      .slice(MAX_PRODUCTS)
      .forEach((id) => this.records.remove(id));
  }
}
