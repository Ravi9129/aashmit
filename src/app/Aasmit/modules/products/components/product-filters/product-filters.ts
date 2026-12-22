import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ProductArtwork } from '../product-artwork/product-artwork';
import { Category } from '@shared/models/product.model';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';

/** Filters live in the address, so a filtered list can be shared or bookmarked. */
@Component({
  selector: 'app-product-filters',
  imports: [ProductArtwork, RouterLink, RouterLinkActive],
  templateUrl: './product-filters.html',
  styleUrl: './product-filters.css',
})
export class ProductFilters {
  private readonly router = inject(Router);

  readonly categories = input.required<readonly Category[]>();
  readonly count = input.required<number>();
  readonly sort = input.required<ProductSort>();
  protected readonly sorts = PRODUCT_SORTS;

  protected readonly departments = [
    { label: 'All products', path: '/products' },
    { label: 'Clothing', path: '/clothing' },
    { label: 'Jewellery', path: '/jewellery' },
  ];

  protected changeSort(sort: string): void {
    void this.router.navigate([], {
      queryParams: { sort: sort === 'featured' ? null : sort },
      queryParamsHandling: 'merge',
    });
  }
}
