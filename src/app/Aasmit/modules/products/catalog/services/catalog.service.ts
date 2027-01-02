import { computed, inject, Injectable, signal } from '@angular/core';
import { ApiData } from '@shared/api/models/api-data.model';
import { Page } from '@shared/api/models/page.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { apiErrorMessage, isApiStatus } from '@shared/api/utils/api-error';
import { ApiQuery } from '@shared/api/utils/api-params';
import { SizeGuideService } from '@modules/products/size-guide/services/size-guide.service';
import { SizeGuideTable } from '@modules/products/size-guide/models/size-guide.model';
import { Category, Department, Product } from '@shared/models/product.model';
import { ProductAnswer, ProductCardAnswer } from '../models/product-answer.model';
import { StoreDepartmentAnswer } from '../models/store-department.model';
import { answerToProduct, cardToProduct } from '../utils/to-product';

const PATH = '/store/products';

interface KnownProduct {
  /** Undefined while it loads, and for a product that shoppers may not see. */
  product?: Product;
  isLoading: boolean;
  problem: string;
}

/** What shoppers can see. The API leaves out everything that is hidden, off or not approved. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly api = inject(ApiClient);
  private readonly sizeGuide = inject(SizeGuideService);

  /** Departments and categories with something to buy. */
  private readonly tree = this.api.load<StoreDepartmentAnswer[]>(() => '/store/departments', []);
  readonly isTreeLoaded = this.tree.isLoaded;
  readonly departments = computed<readonly Department[]>(() => this.tree.value());
  readonly filledCategories = computed<readonly Category[]>(() =>
    this.tree.value().flatMap(({ slug: department, categories }) =>
      categories.map(({ slug, label, artwork, imageUrl, sizeGuide }) => ({
        slug,
        label,
        department,
        artwork,
        imageUrl: imageUrl ?? undefined,
        sizeGuide: sizeGuide ?? undefined,
      })),
    ),
  );

  /** Products on sale by category. */
  readonly productCounts = computed(
    () =>
      new Map(
        this.tree
          .value()
          .flatMap(({ categories }) => categories)
          .map(({ slug, productCount }) => [slug, productCount] as const),
      ),
  );

  /** Whole products by address. Prices and stock come from the API, never from the browser. */
  private readonly known = signal<ReadonlyMap<string, KnownProduct>>(new Map());
  private readonly asked = new Set<string>();

  departmentBySlug(slug: string | undefined): Department | undefined {
    return this.departments().find((department) => department.slug === slug);
  }

  categoryBySlug(slug: string | undefined): Category | undefined {
    return this.filledCategories().find((category) => category.slug === slug);
  }

  sizeGuideOf({ sizeGuide }: Pick<Product, 'sizeGuide'>): SizeGuideTable | undefined {
    return this.sizeGuide.bySlug(sizeGuide);
  }

  /** Loads the product the first time somebody asks. Until then it is undefined. */
  productById(id: string): Product | undefined {
    this.ask(id);
    return this.known().get(id)?.product;
  }

  productsByIds(ids: readonly string[]): Product[] {
    return ids.flatMap((id) => this.productById(id) ?? []);
  }

  isLoading(id: string): boolean {
    return this.known().get(id)?.isLoading ?? true;
  }

  /** Why the product could not be loaded. Empty when it only does not exist. */
  problemOf(id: string): string {
    return this.known().get(id)?.problem ?? '';
  }

  /** Reads price and stock again, for example before paying. */
  refresh(ids: readonly string[]): void {
    ids.forEach((id) => void this.fetch(id));
  }

  /** Products of a list, by the filters of the API. `undefined` loads nothing. */
  list(query: () => ApiQuery | undefined): ApiData<Page<Product>> {
    return this.api.load<Page<ProductCardAnswer>, Page<Product>>(
      () => {
        const wanted = query();
        return wanted && { path: PATH, query: wanted };
      },
      { items: [], total: 0 },
      ({ items, total }) => ({ items: items.map(cardToProduct), total }),
    );
  }

  /** Others from the same category first, then the rest of the department. */
  related(id: () => string | undefined): ApiData<Product[]> {
    return this.api.load<ProductCardAnswer[], Product[]>(
      () => {
        const wanted = id();
        return wanted && `${PATH}/${encodeURIComponent(wanted)}/related`;
      },
      [],
      (cards) => cards.map(cardToProduct),
    );
  }

  private ask(id: string): void {
    if (!id || this.asked.has(id)) return;
    this.asked.add(id);
    // After this reading is done, because a computed value may not change a signal.
    queueMicrotask(() => void this.fetch(id));
  }

  private async fetch(id: string): Promise<void> {
    this.asked.add(id);
    const earlier = this.known().get(id)?.product;
    this.remember(id, { product: earlier, isLoading: true, problem: '' });
    try {
      const answer = await this.api.send(
        this.api.get<ProductAnswer>(`${PATH}/${encodeURIComponent(id)}`),
      );
      this.remember(id, { product: answerToProduct(answer), isLoading: false, problem: '' });
    } catch (error) {
      const isGone = isApiStatus(error, 404);
      // A bad connection is tried again the next time somebody asks.
      if (!isGone) this.asked.delete(id);
      this.remember(id, {
        product: isGone ? undefined : earlier,
        isLoading: false,
        problem: isGone ? '' : apiErrorMessage(error),
      });
    }
  }

  private remember(id: string, entry: KnownProduct): void {
    this.known.update((known) => new Map(known).set(id, entry));
  }
}
