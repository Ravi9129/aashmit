import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';

/** Products another shopper picked. Nothing about that shopper is in the link. */
@Component({
  selector: 'app-shared-list-page',
  imports: [EmptyState, PageHeader, ProductGrid, RouterLink],
  templateUrl: './shared-list-page.html',
  styleUrl: './shared-list-page.css',
})
export class SharedListPage {
  private readonly catalog = inject(CatalogService);
  /** From the address: product ids with commas. */
  readonly ids = input<string>();
  protected readonly products = computed(() =>
    this.catalog.productsByIds((this.ids() ?? '').split(',').filter(Boolean).slice(0, 100)),
  );
}
