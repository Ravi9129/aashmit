import { Component, input } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { ProductArtwork } from '../product-artwork/product-artwork';

/** The real photo when there is one, or the drawing. */

@Component({
  selector: 'app-product-picture',
  imports: [ProductArtwork],
  templateUrl: './product-picture.html',
  styleUrl: './product-picture.css',
})
export class ProductPicture {
  readonly artwork = input.required<Product['artwork']>();
  readonly imageUrl = input<string>();
  readonly alt = input('');
}
