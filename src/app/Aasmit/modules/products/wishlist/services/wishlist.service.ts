import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ProductCardAnswer } from '@modules/products/catalog/models/product-answer.model';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { cardToProduct } from '@modules/products/catalog/utils/to-product';
import { Product } from '@shared/models/product.model';
import { StorageService } from '@shared/services/storage.service';
import { SessionService } from '@users/core/services/session.service';

const STORAGE_KEY = 'aasmit.wishlist';
const PATH = '/customer/wishlist';

/** Saved products. Visitors keep them in the browser, signed-in shoppers in their account. */
@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly api = inject(ApiClient);
  private readonly customerId = inject(SessionService).customerId;
  private readonly storage = inject(StorageService);

  private readonly visitorSlugs = signal<string[]>([]);
  private readonly visitorList = inject(CatalogService).list(() =>
    this.visitorSlugs().length
      ? { slugs: this.visitorSlugs().slice(0, 50), pageSize: 50 }
      : undefined,
  );
  private readonly customerList = this.api.load<ProductCardAnswer[], Product[]>(
    () => (this.customerId() ? PATH : undefined),
    [],
    (cards) => cards.map(cardToProduct),
  );
  private isMoving = false;

  readonly products = computed<readonly Product[]>(() =>
    this.customerId() ? this.customerList.value() : this.visitorList.value().items,
  );
  readonly count = computed(() => this.products().length);

  constructor() {
    // After signing in, what the visitor saved goes into the account.
    effect(() => {
      const products = this.visitorList.value().items;
      if (this.customerId() && products.length) untracked(() => void this.move(products));
    });
  }

  /** Called after the first browser render so server and browser markup match. */
  restore(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (Array.isArray(stored)) {
      this.visitorSlugs.set(stored.filter((id): id is string => typeof id === 'string'));
    }
  }

  has(slug: string): boolean {
    return this.customerId()
      ? this.customerList.value().some(({ id }) => id === slug)
      : this.visitorSlugs().includes(slug);
  }

  toggle(product: Product): void {
    if (this.customerId()) {
      void this.toggleInAccount(product);
      return;
    }
    const slugs = this.visitorSlugs();
    this.keep(
      slugs.includes(product.id)
        ? slugs.filter((slug) => slug !== product.id)
        : [...slugs, product.id],
    );
  }

  /** The heart changes at once, and back when the API says no. */
  private async toggleInAccount(product: Product): Promise<void> {
    const isSaved = this.has(product.id);
    const before = this.customerList.value();
    this.customerList.set(
      isSaved ? before.filter(({ id }) => id !== product.id) : [product, ...before],
    );
    const path = `${PATH}/${product.productId}`;
    try {
      await this.api.send(isSaved ? this.api.delete(path) : this.api.put(path));
    } catch {
      this.customerList.reload();
    }
  }

  private async move(products: readonly Product[]): Promise<void> {
    if (this.isMoving) return;
    this.isMoving = true;
    const results = await Promise.allSettled(
      products.map(({ productId }) => this.api.send(this.api.put(`${PATH}/${productId}`))),
    );
    // What could not be moved stays in the browser for the next visit.
    if (results.every(({ status }) => status === 'fulfilled')) this.keep([]);
    this.customerList.reload();
    this.isMoving = false;
  }

  private keep(slugs: string[]): void {
    this.visitorSlugs.set(slugs);
    this.storage.write(STORAGE_KEY, slugs);
  }
}
