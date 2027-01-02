import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PRODUCT_SORTS, ProductSort } from '../../models/product-filter.model';

/** Number of products and their order. The order lives in the address, so a list can be shared. */
@Component({
  selector: 'app-product-sort',
  templateUrl: './product-sort.html',
  styleUrl: './product-sort.css',
})
export class ProductSortMenu {
  private readonly router = inject(Router);

  readonly count = input.required<number>();
  readonly sort = input.required<ProductSort>();
  protected readonly sorts = PRODUCT_SORTS;

  protected changeSort(sort: string): void {
    void this.router.navigate([], {
      queryParams: { sort: sort === 'featured' ? null : sort },
      queryParamsHandling: 'merge',
    });
  }
}
