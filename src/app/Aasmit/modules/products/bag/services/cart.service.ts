import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ShopperLimitsService } from '@modules/products/catalog/services/shopper-limits.service';
import { Product } from '@shared/models/product.model';
import { StorageService } from '@shared/services/storage.service';
import { SessionService } from '@users/core/services/session.service';
import { CartItem, StoredCartLine } from '../models/cart-item.model';
import { CustomerBagService } from './customer-bag.service';

const STORAGE_KEY = 'aasmit.cart';

/** The bag. Visitors keep it in the browser, signed-in shoppers in their account. */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly catalog = inject(CatalogService);
  private readonly customerBag = inject(CustomerBagService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly limits = inject(ShopperLimitsService).limits;
  private readonly storage = inject(StorageService);
  private readonly visitorLines = signal<readonly StoredCartLine[]>([]);
  private isMerging = false;

  private readonly lines = computed<readonly StoredCartLine[]>(() =>
    this.customerId() ? this.customerBag.bag.value().lines : this.visitorLines(),
  );
  readonly isOpen = signal(false);
  /** Why the last change did not work. */
  readonly problem = this.customerBag.problem.asReadonly();

  /** Read from the catalogue, so prices and stock in the bag are always current. */
  readonly items = computed<CartItem[]>(() =>
    this.lines().flatMap(({ productId, variantId, quantity }) => {
      const product = this.catalog.productById(productId);
      const variant = product?.variants.find(({ id }) => id === variantId);
      return product && variant?.stock
        ? [
            {
              product,
              variant,
              quantity: Math.min(quantity, variant.stock, this.limits().maximumQuantity),
            },
          ]
        : [];
    }),
  );
  readonly isLoading = computed(() => {
    const isBagLoading = !!this.customerId() && !this.customerBag.bag.isLoaded();
    return isBagLoading || this.lines().some(({ productId }) => this.catalog.isLoading(productId));
  });
  /** Lines that were sold out or taken from the store after they went in the bag. */
  readonly missingCount = computed(() =>
    this.isLoading() ? 0 : this.lines().length - this.items().length,
  );
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );
  readonly shipping = computed(() => {
    const { freeShippingAbove, shippingFee } = this.settings();
    return !this.count() || this.subtotal() >= freeShippingAbove ? 0 : shippingFee;
  });

  constructor() {
    // After signing in, what the visitor chose goes into the account.
    effect(() => {
      if (this.customerId() && this.visitorLines().length) untracked(() => void this.merge());
    });
  }

  /** Called after the first browser render so server and browser markup match. */
  restore(): void {
    this.load();
    // The bag stays the same in every open tab.
    addEventListener('storage', ({ key }) => {
      if (key === STORAGE_KEY) this.load();
    });
  }

  /** `variantId` can be left out only when the product has a single option. */
  add(product: Product, variantId?: string, quantity = 1): void {
    const id = variantId ?? (product.variants.length === 1 ? product.variants[0].id : undefined);
    const variant = product.variants.find((item) => item.id === id && item.stock > 0);
    if (!variant) return;
    if (this.customerId()) {
      void this.customerBag.add(variant.id, Math.min(quantity, this.limits().maximumQuantity));
      return;
    }
    const current = this.lines().find((line) => this.isLine(line, product.id, variant.id));
    if (current) {
      this.setQuantity(product.id, variant.id, current.quantity + quantity);
    } else {
      const line = {
        productId: product.id,
        variantId: variant.id,
        quantity: Math.min(quantity, this.limits().maximumQuantity),
      };
      this.update([...this.lines(), line]);
    }
  }

  setQuantity(productId: string, variantId: string, quantity: number): void {
    const next = Math.min(quantity, this.limits().maximumQuantity);
    if (this.customerId()) {
      void this.customerBag.setQuantity(variantId, next);
      return;
    }
    this.update(
      next < 1
        ? this.lines().filter((line) => !this.isLine(line, productId, variantId))
        : this.lines().map((line) =>
            this.isLine(line, productId, variantId) ? { ...line, quantity: next } : line,
          ),
    );
  }

  canAddMore({ quantity, variant }: CartItem): boolean {
    return quantity < Math.min(this.limits().maximumQuantity, variant.stock);
  }

  removeMissing(): void {
    const items = this.items();
    this.lines()
      .filter(
        (line) => !items.some(({ product, variant }) => this.isLine(line, product.id, variant.id)),
      )
      .forEach(({ productId, variantId }) => this.setQuantity(productId, variantId, 0));
  }

  /** Reads the bag, prices and stock again, for example after an order. */
  reload(): void {
    if (this.customerId()) this.customerBag.bag.reload();
    this.catalog.refresh([...new Set(this.lines().map(({ productId }) => productId))]);
  }

  private async merge(): Promise<void> {
    if (this.isMerging) return;
    this.isMerging = true;
    // When it fails, the lines stay in the browser for the next visit.
    if (await this.customerBag.merge(this.visitorLines())) this.update([]);
    this.isMerging = false;
  }

  private load(): void {
    const stored = this.storage.read(STORAGE_KEY);
    if (!Array.isArray(stored)) return this.visitorLines.set([]);
    this.visitorLines.set(
      (stored as (Partial<StoredCartLine> | null)[]).flatMap((line) => {
        const quantity = Math.min(
          Math.trunc(Number(line?.quantity)),
          this.limits().maximumQuantity,
        );
        return line?.productId && line.variantId && quantity > 0
          ? [{ productId: line.productId, variantId: line.variantId, quantity }]
          : [];
      }),
    );
  }

  private isLine(line: StoredCartLine, productId: string, variantId: string): boolean {
    return line.productId === productId && line.variantId === variantId;
  }

  private update(lines: readonly StoredCartLine[]): void {
    this.visitorLines.set(lines);
    this.storage.write(STORAGE_KEY, lines);
  }
}
