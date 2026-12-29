import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { Product } from '@shared/models/product.model';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';

const VISIBLE_PRODUCTS = 12;
const MAX_FILTERS = 6;

@Component({
  selector: 'app-explore-products',
  imports: [ProductGrid, RouterLink, SectionHeading],
  templateUrl: './explore-products.html',
  styleUrl: './explore-products.css',
})
export class ExploreProducts {
  private readonly catalog = inject(CatalogService);

  readonly products = input.required<readonly Product[]>();
  protected readonly selectedSlug = signal<string | null>(null);

  protected readonly filters = computed(() => [
    { slug: null, label: 'All' },
    ...this.catalog.filledCategories().slice(0, MAX_FILTERS),
  ]);

  protected readonly visibleProducts = computed(() => {
    const slug = this.selectedSlug();
    return this.products()
      .filter((product) => !slug || product.categorySlug === slug)
      .slice(0, VISIBLE_PRODUCTS);
  });
}
