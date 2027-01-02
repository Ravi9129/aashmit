import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { PageHeader } from '@shared/components/page-header/page-header';
import { StoreCollectionService } from '../../services/store-collection.service';

/** The products of one collection. */
@Component({
  selector: 'app-collection-page',
  imports: [DecimalPipe, EmptyState, PageHeader, ProductGrid, RouterLink],
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.css',
})
export class CollectionPage {
  protected readonly collections = inject(StoreCollectionService).collections;

  /** From the address. */
  readonly collectionId = input.required<string>();
  protected readonly parents = [{ label: 'Collections', path: '/collections' }];
  protected readonly collection = computed(() =>
    this.collections.value().find(({ slug }) => slug === this.collectionId()),
  );
  protected readonly total = computed(
    () => this.collection()?.products.reduce((sum, { price }) => sum + price, 0) ?? 0,
  );
}
