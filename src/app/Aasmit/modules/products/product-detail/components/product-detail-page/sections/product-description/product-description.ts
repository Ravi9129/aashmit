import { Component, input } from '@angular/core';
import { Product } from '@shared/models/product.model';

/** Description, highlights and the details table. */

@Component({
  selector: 'app-product-description',
  templateUrl: './product-description.html',
  styleUrl: './product-description.css',
})
export class ProductDescription {
  readonly product = input.required<Product>();
}
