import { Component, input } from '@angular/core';
import { ProductGrid } from '@modules/dashboard/components/product-grid/product-grid';
import { SectionHeading } from '@shared/components/section-heading/section-heading';
import { Product } from '@shared/models/product.model';

@Component({
  selector: 'app-saved-products',
  imports: [ProductGrid, SectionHeading],
  templateUrl: './saved-products.html',
  styleUrl: './saved-products.css',
})
export class SavedProducts {
  readonly products = input.required<readonly Product[]>();
}
