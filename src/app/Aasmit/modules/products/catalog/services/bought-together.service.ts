import { computed, inject, Injectable, Signal } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { totalStock } from '@shared/utils/product-variants';
import { CatalogService } from './catalog.service';

/** Products that go well with another one: from other categories of the store. */
@Injectable({ providedIn: 'root' })
export class BoughtTogetherService {
  private readonly catalog = inject(CatalogService);

  /** Whole products, because the shopper chooses colour and size right there. */
  productsFor(product: () => Product, count = 3): Signal<Product[]> {
    const related = this.catalog.related(() => product().id);
    const slugs = computed(() => {
      const others = related
        .value()
        .filter(
          ({ categorySlug, isInStock }) => isInStock && categorySlug !== product().categorySlug,
        );
      // One product of each category gives a mixed outfit.
      return others
        .filter(
          ({ categorySlug }, index) =>
            others.findIndex((other) => other.categorySlug === categorySlug) === index,
        )
        .slice(0, count)
        .map(({ id }) => id);
    });
    return computed(() => this.catalog.productsByIds(slugs()).filter(totalStock));
  }
}
