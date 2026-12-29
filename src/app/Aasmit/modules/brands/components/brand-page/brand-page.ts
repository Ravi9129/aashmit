import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductListing } from '@modules/products/product-list/components/product-listing/product-listing';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { BrandService } from '../../services/brand.service';

/** All products of one brand. */

@Component({
  selector: 'app-brand-page',
  imports: [EmptyState, ProductListing, RouterLink],
  templateUrl: './brand-page.html',
  styleUrl: './brand-page.css',
})
export class BrandPage {
  private readonly catalog = inject(CatalogService);
  private readonly brandService = inject(BrandService);

  /** From the address. */
  readonly brandId = input.required<string>();
  readonly sort = input<string>();

  protected readonly products = computed(() => this.catalog.productsByBrand(this.brandId()));
  /** A brand that shoppers may not see looks the same as one that does not exist. */
  protected readonly brand = computed(() =>
    this.products().length ? this.brandService.brandById(this.brandId()) : undefined,
  );
}
