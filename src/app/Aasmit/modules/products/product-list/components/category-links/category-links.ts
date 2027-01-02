import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { Category } from '@shared/models/product.model';

/** Categories as small round pictures above a product list. */
@Component({
  selector: 'app-category-links',
  imports: [ProductPicture, RouterLink, RouterLinkActive],
  templateUrl: './category-links.html',
  styleUrl: './category-links.css',
})
export class CategoryLinks {
  readonly categories = input.required<readonly Category[]>();
  protected readonly path = categoryPath;
}
