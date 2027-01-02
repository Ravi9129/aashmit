import { Component, computed, inject, input, output } from '@angular/core';
import { SizeGuide } from '@modules/products/size-guide/components/size-guide/size-guide';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { SizeFinder } from '@modules/products/size-finder/components/size-finder/size-finder';
import { FitSummary } from '@modules/reviews/components/fit-summary/fit-summary';
import { Product } from '@shared/models/product.model';
import { sizesOf } from '@shared/utils/product-variants';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';

/** Colour and size choices. A size without stock in the chosen colour cannot be picked. */

@Component({
  selector: 'app-product-options',
  imports: [FitSummary, ProductPicture, SizeFinder, SizeGuide],
  templateUrl: './product-options.html',
  styleUrl: './product-options.css',
})
export class ProductOptions {
  private readonly category = inject(CategoryService);

  readonly product = input.required<Product>();
  readonly color = input.required<string>();
  readonly size = input.required<string>();
  readonly colorChanged = output<string>();
  readonly sizeChanged = output<string>();

  /** Only categories with a size table show the size help. */
  protected readonly sizeGuide = computed(() => this.category.sizeGuideOf(this.product()));

  protected readonly sizes = computed(() =>
    sizesOf(this.product()).map((size) => ({
      size,
      stock:
        this.product().variants.find(
          (variant) => variant.size === size && variant.color === this.color(),
        )?.stock ?? 0,
    })),
  );
}
