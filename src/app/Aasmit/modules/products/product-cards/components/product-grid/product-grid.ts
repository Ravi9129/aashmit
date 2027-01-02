import { Component, input } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-grid',
  imports: [ProductCard],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.css',
})
export class ProductGrid {
  readonly products = input.required<readonly Product[]>();
  /** Colours the shopper filters by. */
  readonly colors = input<readonly string[]>([]);
}
