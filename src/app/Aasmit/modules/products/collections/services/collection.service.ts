import { computed, inject, Injectable } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId, toSlug } from '@shared/utils/create-id';
import { SAMPLE_COLLECTIONS } from '../data/collections.data';
import { Collection } from '../models/collection.model';

export type CollectionDraft = Pick<Collection, 'name' | 'description' | 'productIds'>;

@Injectable({ providedIn: 'root' })
export class CollectionService {
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<Collection>(
    'collections',
    SAMPLE_COLLECTIONS,
  );

  readonly collections = this.records.all;
  /** What shoppers see: active, and with products that can be bought now. */
  readonly openCollections = computed(() =>
    this.collections()
      .filter(({ isActive }) => isActive)
      .map((collection) => ({
        ...collection,
        products: this.catalog.productsByIds(collection.productIds),
      }))
      .filter(({ products }) => products.length),
  );

  add(draft: CollectionDraft): void {
    const slug = toSlug(draft.name);
    const id = !slug || this.records.find(slug) ? toSlug(`${slug} ${createId('C')}`) : slug;
    this.records.save({ ...draft, id, isActive: true });
  }

  change(id: string, changes: Partial<Omit<Collection, 'id'>>): void {
    this.records.update(id, changes);
  }

  remove(id: string): void {
    this.records.remove(id);
  }
}
