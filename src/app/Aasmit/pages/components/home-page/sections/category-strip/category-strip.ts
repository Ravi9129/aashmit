import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductArtwork } from '@modules/dashboard/components/product-artwork/product-artwork';
import { Category } from '@shared/models/product.model';

/** One row of small category pictures at the top of the home page. */
@Component({
  selector: 'app-category-strip',
  imports: [ProductArtwork, RouterLink],
  templateUrl: './category-strip.html',
  styleUrl: './category-strip.css',
})
export class CategoryStrip {
  readonly categories = input.required<readonly Category[]>();
}
