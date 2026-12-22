import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { Product } from '@shared/models/product.model';
import { sizesOf } from '@shared/utils/product-variants';
import { Facet } from '../../models/facet.model';
import { ProductFilter } from '../../models/product-filter.model';

/** Brand, colour, size, price, rating and stock filters. They live in the address. */

@Component({
  selector: 'app-product-facets',
  templateUrl: './product-facets.html',
  styleUrl: './product-facets.css',
})
export class ProductFacets {
  private readonly router = inject(Router);
  private readonly brand = inject(BrandService);

  readonly products = input.required<readonly Product[]>();
  readonly selected = input.required<ProductFilter>();

  protected readonly facets = computed<Facet[]>(() => {
    const products = this.products();
    const selected = this.selected();
    const same = (values: string[]) =>
      [...new Set(values)].map((value) => ({ value, label: value }));
    return [
      {
        key: 'brand',
        label: 'Brand',
        value: selected.brandId ?? '',
        options: same(products.map(({ brandId }) => brandId)).map(({ value }) => ({
          value,
          label: this.brand.brandById(value)?.name ?? value,
        })),
      },
      {
        key: 'color',
        label: 'Colour',
        value: selected.color ?? '',
        options: same(products.flatMap(({ colors }) => colors.map(({ name }) => name))),
      },
      {
        key: 'size',
        label: 'Size',
        value: selected.size ?? '',
        options: same(products.flatMap((product) => sizesOf(product))),
      },
      {
        key: 'price',
        label: 'Price',
        value: String(selected.priceUpTo ?? ''),
        options: [500, 1000, 1500, 2000].map((price) => ({
          value: String(price),
          label: `Up to ₹${price}`,
        })),
      },
      {
        key: 'rating',
        label: 'Rating',
        value: String(selected.minimumRating ?? ''),
        options: [4, 3].map((rating) => ({
          value: String(rating),
          label: `${rating} stars and up`,
        })),
      },
      {
        key: 'stock',
        label: 'Stock',
        value: selected.inStockOnly ? 'in' : '',
        options: [{ value: 'in', label: 'In stock only' }],
      },
    ];
  });
  protected readonly hasSelection = computed(() => this.facets().some(({ value }) => value));

  protected change(key: string, value: string): void {
    this.navigate({ [key]: value || null });
  }

  protected clear(): void {
    this.navigate(Object.fromEntries(this.facets().map(({ key }) => [key, null])));
  }

  private navigate(queryParams: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }
}
