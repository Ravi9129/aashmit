import { computed, inject, Injectable } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { Product } from '@shared/models/product.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';

export const MAX_COMPARED = 4;

/** Products to see next to each other, all from the same department. */
@Injectable({ providedIn: 'root' })
export class ProductCompareService {
  private readonly catalog = inject(CatalogService);
  private readonly records = inject(LocalCollectionService).open<{ id: string }>('compare', []);

  readonly products = computed(() =>
    this.catalog.productsByIds(this.records.all().map(({ id }) => id)),
  );

  has(productId: string): boolean {
    return this.products().some(({ id }) => id === productId);
  }

  /** Why the product cannot be added, or null. */
  problem(product: Product): string | null {
    const products = this.products();
    if (products.length >= MAX_COMPARED) return `You can compare ${MAX_COMPARED} products at once.`;
    return products.length && products[0].department !== product.department
      ? 'Only products of the same department can be compared.'
      : null;
  }

  add(product: Product): string | null {
    const problem = this.has(product.id) ? null : this.problem(product);
    if (!problem) this.records.save({ id: product.id });
    return problem;
  }

  remove(productId: string): void {
    this.records.remove(productId);
  }

  clear(): void {
    this.records.all().forEach(({ id }) => this.records.remove(id));
  }
}
