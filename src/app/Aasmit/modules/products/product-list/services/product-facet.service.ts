import { inject, Injectable } from '@angular/core';
import { BrandService } from '@modules/brands/services/brand.service';
import { Product } from '@shared/models/product.model';
import { sizesOf } from '@shared/utils/product-variants';
import { PRICE_RANGES } from '../data/price-ranges.data';
import { Facet } from '../models/facet.model';
import { ProductFilter } from '../models/product-filter.model';

/** Filter names in the address. */
export const FACET_KEYS = ['brand', 'color', 'size', 'price', 'rating', 'stock'] as const;

type FacetKey = (typeof FACET_KEYS)[number];
export type FacetValues = Record<FacetKey, readonly string[]>;

/** Reads the filters from the address and works out the choices for a list of products. */
@Injectable({ providedIn: 'root' })
export class ProductFacetService {
  private readonly brand = inject(BrandService);

  /** Values are separated by commas: ?size=M,L */
  read(params: { get(name: string): string | null } | undefined): FacetValues {
    const values = (key: string) => (params?.get(key) ?? '').split(',').filter(Boolean);
    return {
      brand: values('brand'),
      color: values('color'),
      size: values('size'),
      price: values('price'),
      rating: values('rating'),
      stock: values('stock'),
    };
  }

  toFilter({ brand, color, size, price, rating, stock }: FacetValues): ProductFilter {
    const ratings = rating.map(Number).filter((value) => value > 0);
    return {
      brandIds: brand,
      colors: color,
      sizes: size,
      priceRanges: PRICE_RANGES.filter(({ value }) => price.includes(value)).map(
        ({ range }) => range,
      ),
      minimumRating: ratings.length ? Math.min(...ratings) : undefined,
      inStockOnly: stock.includes('in'),
    };
  }

  /** Only choices that some product has. */
  facets(products: readonly Product[], selected: FacetValues): Facet[] {
    const options = (values: string[]) =>
      [...new Set(values)].map((value) => ({ value, label: value }));
    const choices: Record<FacetKey, { label: string; options: Facet['options'] }> = {
      brand: {
        label: 'Brand',
        options: options(products.map(({ brandId }) => brandId)).map(({ value }) => ({
          value,
          label: this.brand.brandById(value)?.name ?? value,
        })),
      },
      color: {
        label: 'Colour',
        options: options(products.flatMap(({ colors }) => colors.map(({ name }) => name))),
      },
      size: { label: 'Size', options: options(products.flatMap((product) => sizesOf(product))) },
      price: {
        label: 'Price',
        options: PRICE_RANGES.filter(({ range }) =>
          products.some(({ price }) => price >= range.from && price <= range.to),
        ).map(({ value, label }) => ({ value, label })),
      },
      rating: {
        label: 'Rating',
        options: [4, 3].map((stars) => ({ value: `${stars}`, label: `${stars} stars and up` })),
      },
      stock: { label: 'Stock', options: [{ value: 'in', label: 'In stock only' }] },
    };
    return FACET_KEYS.map((key) => ({ key, ...choices[key], values: selected[key] }));
  }
}
