import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { Category } from '@shared/models/product.model';

/** One row of small category pictures at the top of the home page. */
@Component({
  selector: 'app-category-strip',
  imports: [ProductPicture, RouterLink],
  templateUrl: './category-strip.html',
  styleUrl: './category-strip.css',
})
export class CategoryStrip {
  readonly categories = input.required<readonly Category[]>();
  protected readonly path = categoryPath;
}
