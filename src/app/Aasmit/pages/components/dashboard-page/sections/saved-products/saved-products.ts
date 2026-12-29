import { Component, computed, input } from '@angular/core';
import { ProductGrid } from '@modules/products/product-cards/components/product-grid/product-grid';
import { ShareListButton } from '@modules/shared-lists/components/share-list-button/share-list-button';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { Product } from '@shared/models/product.model';

@Component({
  selector: 'app-saved-products',
  imports: [ProductGrid, SectionHeading, ShareListButton],
  templateUrl: './saved-products.html',
  styleUrl: './saved-products.css',
})
export class SavedProducts {
  readonly products = input.required<readonly Product[]>();
  protected readonly productIds = computed(() => this.products().map(({ id }) => id));
}
