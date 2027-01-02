import { inject, Injectable } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { Collection, CollectionDraft } from '../models/collection.model';

const PATH = '/master/collections';

/** Every collection, for the master team. Shoppers use StoreCollectionService. */
@Injectable({ providedIn: 'root' })
export class CollectionService {
  private readonly api = inject(ApiClient);

  list(): ApiData<Collection[]> {
    return this.api.load<Collection[]>(() => PATH, []);
  }

  add(draft: CollectionDraft): Promise<void> {
    return this.api.send(this.api.post(PATH, { ...draft, isActive: true }));
  }

  change(collection: Collection, changes: Partial<Collection>): Promise<void> {
    const { collectionId, name, description, productIds, isActive } = {
      ...collection,
      ...changes,
    };
    return this.api.send(
      this.api.put(`${PATH}/${collectionId}`, { name, description, productIds, isActive }),
    );
  }

  remove(collectionId: number): Promise<void> {
    return this.api.send(this.api.delete(`${PATH}/${collectionId}`));
  }
}
