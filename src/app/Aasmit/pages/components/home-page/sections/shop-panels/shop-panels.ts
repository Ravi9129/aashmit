import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryPath } from '@modules/products/categories/utils/category-path';
import { ProductArtwork } from '@modules/products/product-cards/components/product-artwork/product-artwork';
import { Product } from '@shared/models/product.model';
import { ShopPanel } from '@pages/models/home-content.model';

/** Cards with four products each, side by side. */
@Component({
  selector: 'app-shop-panels',
  imports: [DecimalPipe, ProductArtwork, RouterLink],
  templateUrl: './shop-panels.html',
  styleUrl: './shop-panels.css',
})
export class ShopPanels {
  /** To the category, so there is more to choose from. */
  protected readonly path = ({ department, categorySlug }: Product) =>
    categoryPath({ department, slug: categorySlug });

  readonly panels = input.required<readonly ShopPanel[]>();
}
