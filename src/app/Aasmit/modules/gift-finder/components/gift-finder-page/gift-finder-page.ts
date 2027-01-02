import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { ReviewService } from '@modules/reviews/services/review.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { totalStock } from '@shared/utils/product-variants';
import { GIFT_BUDGETS } from '../../data/gift-budgets.data';

/** Helps to choose a present with three short questions. The answers live in the address. */
@Component({
  selector: 'app-gift-finder-page',
  imports: [EmptyState, PageHeader, ProductGrid],
  templateUrl: './gift-finder-page.html',
  styleUrl: './gift-finder-page.css',
})
export class GiftFinderPage {
  private readonly catalog = inject(CatalogService);
  private readonly review = inject(ReviewService);
  private readonly router = inject(Router);

  /** From the address. */
  readonly budget = input<string>();
  readonly kind = input<string>();
  readonly size = input<string>();

  protected readonly budgets = GIFT_BUDGETS;
  protected readonly kinds = inject(CategoryService).departments;
  protected readonly gifts = computed(() => {
    const limit = Number(this.budget()) || Infinity;
    return this.catalog
      .products()
      .filter(
        (product) =>
          product.price <= limit &&
          (!this.kind() || product.department === this.kind()) &&
          (this.size() !== 'unknown' || !product.variants.some(({ size }) => size)) &&
          totalStock(product) > 0,
      )
      .map((product) => ({ product, rating: this.review.summary(product.id).average }))
      .sort((a, b) => b.rating - a.rating)
      .map(({ product }) => product);
  });

  protected answer(answers: Record<string, string | null>): void {
    void this.router.navigate([], { queryParams: answers, queryParamsHandling: 'merge' });
  }
}
