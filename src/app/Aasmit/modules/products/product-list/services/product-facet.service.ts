import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { Product } from '@shared/models/product.model';
import { sizesOf } from '@shared/utils/product-variants';
import { PRICE_RANGES } from '../data/price-ranges.data';
import { Facet, FacetOption } from '../models/facet.model';
import { ProductFilter } from '../models/product-filter.model';
import { ProductFilterService } from './product-filter.service';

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

/** Reads the filters from the address and works out the choices for a list of products. */
@Injectable({ providedIn: 'root' })
export class ProductFacetService {
  private readonly brand = inject(BrandService);
  private readonly productFilter = inject(ProductFilterService);
  private readonly router = inject(Router);

  /** Values are separated by commas: ?size=M,L */
  read(params: { get(name: string): string | null } | undefined): FacetValues {
    const values = (key: string) => (params?.get(key) ?? '').split(',').filter(Boolean);
    return {
      brand: values('brand'),
      color: values('color'),
      size: values('size'),
      price: values('price'),
      discount: values('discount'),
      rating: values('rating'),
      stock: values('stock'),
    };
  }

  toFilter({ brand, color, size, price, discount, rating, stock }: FacetValues): ProductFilter {
    /** The lowest limit includes the higher ones. */
    const lowest = (values: readonly string[]) => {
      const numbers = values.map(Number).filter((value) => value > 0);
      return numbers.length ? Math.min(...numbers) : undefined;
    };
    return {
      brandIds: brand,
      colors: color,
      sizes: size,
      priceRanges: PRICE_RANGES.filter(({ value }) => price.includes(value)).map(
        ({ range }) => range,
      ),
      minimumRating: lowest(rating),
      minimumDiscount: lowest(discount),
      inStockOnly: stock.includes('in'),
    };
  }

  /** Writes the values of one filter in the address. */
  choose(key: string, values: readonly string[]): void {
    this.navigate({ [key]: values.join(',') || null });
  }

  clear(): void {
    this.navigate(Object.fromEntries(FACET_KEYS.map((key) => [key, null])));
  }

  private navigate(queryParams: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }

  /** Only choices that some product has, each with the number of products it would leave. */
  facets(products: readonly Product[], selected: FacetValues): Facet[] {
    const options = (values: string[]) =>
      [...new Set(values)].map((value) => ({ value, label: value }));
    const swatches = new Map(
      products.flatMap(({ colors }) => colors.map(({ name, artwork }) => [name, artwork.color])),
    );
    const choices: Record<FacetKey, { label: string; options: Omit<FacetOption, 'count'>[] }> = {
      brand: {
        label: 'Brand',
        options: options(products.map(({ brandId }) => brandId)).map(({ value }) => ({
          value,
          label: this.brand.brandById(value)?.name ?? value,
        })),
      },
      color: {
        label: 'Colour',
        options: options(products.flatMap(({ colors }) => colors.map(({ name }) => name))).map(
          (option) => ({ ...option, swatch: swatches.get(option.value) }),
        ),
      },
      size: { label: 'Size', options: options(products.flatMap((product) => sizesOf(product))) },
      price: {
        label: 'Price',
        options: PRICE_RANGES.filter(({ range }) =>
          products.some(({ price }) => price >= range.from && price <= range.to),
        ).map(({ value, label }) => ({ value, label })),
      },
      discount: {
        label: 'Discount',
        options: [10, 25, 40].map((percent) => ({
          value: `${percent}`,
          label: `${percent}% and more`,
        })),
      },
      rating: {
        label: 'Rating',
        options: [4, 3].map((stars) => ({ value: `${stars}`, label: `${stars} stars and up` })),
      },
      stock: { label: 'Stock', options: [{ value: 'in', label: 'In stock only' }] },
    };
    const count = (key: FacetKey, value: string) =>
      this.productFilter.apply(products, this.toFilter({ ...selected, [key]: [value] })).length;
    return FACET_KEYS.map((key) => ({
      key,
      label: choices[key].label,
      values: selected[key],
      options: choices[key].options.map((option) => ({
        ...option,
        count: count(key, option.value),
      })),
    }));
  }
}
