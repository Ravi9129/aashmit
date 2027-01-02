import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { Product } from '@shared/models/product.model';
import { Collection } from '../../models/collection.model';

/** Cards with the first products of each collection. */
@Component({
  selector: 'app-collection-list',
  imports: [ProductPicture, RouterLink],
  templateUrl: './collection-list.html',
  styleUrl: './collection-list.css',
})
export class CollectionList {
  readonly collections = input.required<readonly (Collection & { products: Product[] })[]>();
}
