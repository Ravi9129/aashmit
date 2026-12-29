import { computed, inject, Injectable, signal } from '@angular/core';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { StorageService } from '@shared/services/storage.service';

const STORAGE_KEY = 'aasmit.wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly catalog = inject(CatalogService);
  private readonly storage = inject(StorageService);
  private readonly productIds = signal<string[]>([]);

  readonly products = computed(() => this.catalog.productsByIds(this.productIds()));
  readonly count = computed(() => this.products().length);

  /** Called after the first browser render so server and browser markup match. */
  restore(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (Array.isArray(stored)) {
      this.productIds.set(stored.filter((id): id is string => typeof id === 'string'));
    }
  }

  has(productId: string): boolean {
    return this.productIds().includes(productId);
  }

  toggle(productId: string): void {
    this.productIds.update((ids) =>
      ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId],
    );
    this.storage.write(STORAGE_KEY, this.productIds());
  }
}
