import { Component, computed, input, output } from '@angular/core';
import { SizeGuide } from '@modules/clothing/components/size-guide/size-guide';
import { SizeFinder } from '@modules/size-finder/components/size-finder/size-finder';
import { Product } from '@shared/models/product.model';
import { sizesOf } from '@shared/utils/product-variants';
import { ProductPicture } from '../../../product-picture/product-picture';

/** Colour and size choices. A size without stock in the chosen colour cannot be picked. */

@Component({
  selector: 'app-product-options',
  imports: [ProductPicture, SizeFinder, SizeGuide],
  templateUrl: './product-options.html',
  styleUrl: './product-options.css',
})
export class ProductOptions {
  readonly product = input.required<Product>();
  readonly color = input.required<string>();
  readonly size = input.required<string>();
  readonly colorChanged = output<string>();
  readonly sizeChanged = output<string>();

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
