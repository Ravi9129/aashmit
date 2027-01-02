import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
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

  protected readonly selectedSlug = signal<string | null>(null);

  protected readonly filters = computed(() => [
    { slug: null, label: 'All' },
    ...this.catalog.filledCategories().slice(0, MAX_FILTERS),
  ]);

  private readonly list = this.catalog.list(() => ({
    category: this.selectedSlug(),
    pageSize: VISIBLE_PRODUCTS,
  }));
  protected readonly visibleProducts = computed(() => this.list.value().items);
}
