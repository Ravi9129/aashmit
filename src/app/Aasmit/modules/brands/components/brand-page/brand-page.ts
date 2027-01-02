import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductListing } from '@modules/products/product-list/components/product-listing/product-listing';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { StoreBrandService } from '../../services/store-brand.service';

/** All products of one brand. */

@Component({
  selector: 'app-brand-page',
  imports: [EmptyState, ProductListing, RouterLink],
  templateUrl: './brand-page.html',
  styleUrl: './brand-page.css',
})
export class BrandPage {
  private readonly storeBrands = inject(StoreBrandService).brands;

  /** From the address. */
  readonly brandId = input.required<string>();
  readonly sort = input<string>();

  protected readonly isLoaded = this.storeBrands.isLoaded;
  /** A brand that shoppers may not see looks the same as one that does not exist. */
  protected readonly brand = computed(() =>
    this.storeBrands.value().find(({ slug }) => slug === this.brandId()),
  );
}
