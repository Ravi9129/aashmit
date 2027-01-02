import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiData } from '@shared/api/models/api-data.model';
import { ApiClient } from '@shared/api/services/api-client.service';
import { ApiQuery } from '@shared/api/utils/api-params';
import { Facet } from '../models/facet.model';
import { ProductFacetsAnswer } from '../models/product-facets-answer.model';
import { ProductScope } from '../models/product-scope.model';

/** Filter names in the address. */
export const FACET_KEYS = [
  'brand',
  'price',
  'size',
  'color',
  'discount',
  'rating',
  'stock',
] as const;

type FacetKey = (typeof FACET_KEYS)[number];
export type FacetValues = Record<FacetKey, readonly string[]>;

/** Reads the filters from the address, and turns them into a question for the API. */
@Injectable({ providedIn: 'root' })
export class ProductFacetService {
  private readonly router = inject(Router);
  private readonly api = inject(ApiClient);

  /** Choices of the filter menus, for the products of this question. */
  load(query: () => ApiQuery): ApiData<ProductFacetsAnswer | null> {
    return this.api.load<ProductFacetsAnswer | null>(
      () => ({ path: '/store/products/filters', query: query() }),
      null,
    );
  }

  /** Values are separated by commas: ?size=M,L */
  read(params: { get(name: string): string | null } | undefined): FacetValues {
    const values = (key: string) => (params?.get(key) ?? '').split(',').filter(Boolean);
    return {
      brand: values('brand'),
      color: values('color'),
      size: values('size'),
      price: values('price').filter((value) => /^\d+-\d+$/.test(value)),
      discount: values('discount'),
      rating: values('rating'),
      stock: values('stock'),
    };
  }

  toQuery(scope: ProductScope, values: FacetValues): ApiQuery {
    /** The lowest limit includes the higher ones. */
    const lowest = (texts: readonly string[], maximum: number) => {
      const numbers = texts.map(Number).filter((value) => value > 0 && value <= maximum);
      return numbers.length ? Math.trunc(Math.min(...numbers)) : undefined;
    };
    return {
      department: scope.department,
      category: scope.category,
      store: scope.store,
      words: scope.words?.trim(),
      brands: scope.brand ? [scope.brand] : values.brand,
      colors: values.color,
      sizes: values.size,
      prices: values.price,
      minimumRating: lowest(values.rating, 5),
      minimumDiscount: lowest(values.discount, 99),
      inStockOnly: values.stock.includes('in') || undefined,
    };
  }

  /** Writes the values of one filter in the address. */
  choose(key: string, values: readonly string[]): void {
    this.navigate({ [key]: values.join(',') || null });
  }

  clear(): void {
    this.navigate(Object.fromEntries(FACET_KEYS.map((key) => [key, null])));
  }

  facets(answer: ProductFacetsAnswer | null, selected: FacetValues): Facet[] {
    if (!answer) return [];
    const choices: [FacetKey, string, ProductFacetsAnswer['brands']][] = [
      ['brand', 'Brand', answer.brands],
      ['price', 'Price', answer.prices],
      ['size', 'Size', answer.sizes],
      ['color', 'Colour', answer.colors],
      ['discount', 'Discount', answer.discounts],
      ['rating', 'Rating', answer.ratings],
      [
        'stock',
        'Stock',
        [
          {
            value: 'in',
            label: 'In stock only',
            productCount: answer.inStockCount,
            colorCode: null,
          },
        ],
      ],
    ];
    return choices.map(([key, label, options]) => ({
      key,
      label,
      values: selected[key],
      options: options.map((option) => ({
        value: option.value,
        label: option.label,
        count: option.productCount,
        swatch: option.colorCode ?? undefined,
      })),
    }));
  }

  private navigate(queryParams: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }
}
