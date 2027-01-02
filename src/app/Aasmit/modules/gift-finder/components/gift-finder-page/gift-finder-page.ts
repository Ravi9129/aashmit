import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';

/** Helps to choose a present with three short questions. The answers live in the address. */
@Component({
  selector: 'app-gift-finder-page',
  imports: [EmptyState, PageHeader, ProductGrid],
  templateUrl: './gift-finder-page.html',
  styleUrl: './gift-finder-page.css',
})
export class GiftFinderPage {
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);

  /** From the address. */
  readonly budget = input<string>();
  readonly kind = input<string>();
  readonly size = input<string>();

  protected readonly kinds = this.catalog.departments;
  protected readonly gifts = this.catalog.list(() => {
    const limit = Number(this.budget());
    return {
      department: this.kind(),
      prices: limit > 0 ? [`0-${limit}`] : [],
      withoutSizesOnly: this.size() === 'unknown' || undefined,
      inStockOnly: true,
      sort: 'rating',
      pageSize: 48,
    };
  });

  protected answer(answers: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams: answers, queryParamsHandling: 'merge' });
  }
}
