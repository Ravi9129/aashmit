import { computed, inject, Injectable, signal } from '@angular/core';
import { CartItem, StoredCartLine } from '../models/cart-item.model';
import { Product } from '@shared/models/product.model';
import { CatalogService } from './catalog.service';
import { StorageService } from '@shared/services/storage.service';

const STORAGE_KEY = 'aasmit.cart';
export const MAX_QUANTITY = 10;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly catalog = inject(CatalogService);
  private readonly storage = inject(StorageService);
  private readonly lines = signal<StoredCartLine[]>([]);

  readonly isOpen = signal(false);
  /** Products come from the catalogue, so prices in the bag are always current. */
  readonly items = computed<CartItem[]>(() =>
    this.lines().flatMap((line) => {
      const product = this.catalog.productById(line.productId);
      return product ? [{ product, quantity: line.quantity }] : [];
    }),
  );
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );

  /** Called after the first browser render so server and browser markup match. */
  restore(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (!Array.isArray(stored)) return;
    this.lines.set(
      (stored as (Partial<StoredCartLine> | null)[]).flatMap((line) => {
        const quantity = Math.min(Math.trunc(Number(line?.quantity)), MAX_QUANTITY);
        return typeof line?.productId === 'string' && quantity > 0
          ? [{ productId: line.productId, quantity }]
          : [];
      }),
    );
  }

  add(product: Product): void {
    const current = this.lines().find((line) => line.productId === product.id);
    if (current) {
      this.setQuantity(product.id, current.quantity + 1);
    } else {
      this.update([...this.lines(), { productId: product.id, quantity: 1 }]);
    }
  }

  setQuantity(productId: string, quantity: number): void {
    const next = Math.min(quantity, MAX_QUANTITY);
    this.update(
      next < 1
        ? this.lines().filter((line) => line.productId !== productId)
        : this.lines().map((line) =>
            line.productId === productId ? { ...line, quantity: next } : line,
          ),
    );
  }

  private update(lines: StoredCartLine[]): void {
    this.lines.set(lines);
    this.storage.write(STORAGE_KEY, lines);
  }
}
