import { computed, inject, Injectable, signal } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { Product } from '@shared/models/product.model';
import { StorageService } from '@shared/services/storage.service';
import { CartItem, StoredCartLine } from '../models/cart-item.model';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';

const STORAGE_KEY = 'aasmit.cart';
export const MAX_QUANTITY = 10;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly catalog = inject(CatalogService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly storage = inject(StorageService);
  private readonly lines = signal<readonly StoredCartLine[]>([]);

  readonly isOpen = signal(false);
  /** Read from the catalogue, so prices and stock in the bag are always current. */
  readonly items = computed<CartItem[]>(() =>
    this.lines().flatMap(({ productId, variantId, quantity }) => {
      const product = this.catalog.productById(productId);
      const variant = product?.variants.find(({ id }) => id === variantId);
      return product && variant?.stock
        ? [{ product, variant, quantity: Math.min(quantity, variant.stock) }]
        : [];
    }),
  );
  /** Lines that were sold out or taken from the store after they went in the bag. */
  readonly missingCount = computed(() => this.lines().length - this.items().length);
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );
  readonly shipping = computed(() => {
    const { freeShippingAbove, shippingFee } = this.settings();
    return !this.count() || this.subtotal() >= freeShippingAbove ? 0 : shippingFee;
  });

  /** Called after the first browser render so server and browser markup match. */
  restore(): void {
    this.load();
    // The bag stays the same in every open tab.
    addEventListener('storage', ({ key }) => {
      if (key === STORAGE_KEY) this.load();
    });
  }

  private load(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (!Array.isArray(stored)) return this.lines.set([]);
    this.lines.set(
      (stored as (Partial<StoredCartLine> | null)[]).flatMap((line) => {
        const quantity = Math.min(Math.trunc(Number(line?.quantity)), MAX_QUANTITY);
        return line?.productId && line.variantId && quantity > 0
          ? [{ productId: line.productId, variantId: line.variantId, quantity }]
          : [];
      }),
    );
  }

  /** `variantId` can be left out only when the product has a single option. */
  add(product: Product, variantId?: string, quantity = 1): void {
    const id = variantId ?? (product.variants.length === 1 ? product.variants[0].id : undefined);
    if (!product.variants.some((variant) => variant.id === id && variant.stock > 0)) return;
    const current = this.lines().find((line) => this.isLine(line, product.id, id!));
    if (current) {
      this.setQuantity(product.id, id!, current.quantity + quantity);
    } else {
      const line = {
        productId: product.id,
        variantId: id!,
        quantity: Math.min(quantity, MAX_QUANTITY),
      };
      this.update([...this.lines(), line]);
    }
  }

  setQuantity(productId: string, variantId: string, quantity: number): void {
    const next = Math.min(quantity, MAX_QUANTITY);
    this.update(
      next < 1
        ? this.lines().filter((line) => !this.isLine(line, productId, variantId))
        : this.lines().map((line) =>
            this.isLine(line, productId, variantId) ? { ...line, quantity: next } : line,
          ),
    );
  }

  canAddMore({ quantity, variant }: CartItem): boolean {
    return quantity < Math.min(MAX_QUANTITY, variant.stock);
  }

  removeMissing(): void {
    const items = this.items();
    this.update(
      this.lines().filter((line) =>
        items.some(({ product, variant }) => this.isLine(line, product.id, variant.id)),
      ),
    );
  }

  clear(): void {
    this.update([]);
  }

  private isLine(line: StoredCartLine, productId: string, variantId: string): boolean {
    return line.productId === productId && line.variantId === variantId;
  }

  private update(lines: readonly StoredCartLine[]): void {
    this.lines.set(lines);
    this.storage.write(STORAGE_KEY, lines);
  }
}
