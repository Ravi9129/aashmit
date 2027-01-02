import { inject, Injectable } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ProductCardAnswer } from '@modules/products/catalog/models/product-answer.model';
import { cardToProduct } from '@modules/products/catalog/utils/to-product';
import { StoreCollection } from '../models/store-collection.model';

type CollectionAnswer = Omit<StoreCollection, 'products'> & { products: ProductCardAnswer[] };

/** Collections that are open now, with products that can be bought. */
@Injectable({ providedIn: 'root' })
export class StoreCollectionService {
  readonly collections = inject(ApiClient).load<CollectionAnswer[], StoreCollection[]>(
    () => '/store/collections',
    [],
    (collections) =>
      collections.map((collection) => ({
        ...collection,
        products: collection.products.map(cardToProduct),
      })),
  );
}
