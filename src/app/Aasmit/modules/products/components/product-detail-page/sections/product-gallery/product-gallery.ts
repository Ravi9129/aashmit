import { Component, computed, input, linkedSignal } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { pictureOf } from '@shared/utils/product-variants';
import { ProductPicture } from '../../../product-picture/product-picture';

/** Main picture with small ones below it. A colour without photos shows its drawing. */

@Component({
  selector: 'app-product-gallery',
  imports: [ProductPicture],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
})
export class ProductGallery {
  readonly product = input.required<Product>();
  readonly color = input.required<string>();

  protected readonly imageUrls = computed<(string | undefined)[]>(() => {
    const color = this.product().colors.find(({ name }) => name === this.color());
    return color?.imageUrls?.length ? color.imageUrls : [this.picture().imageUrl];
  });
  protected readonly picture = computed(() => pictureOf(this.product(), this.color()));
  /** Back to the first picture when the colour changes. */
  protected readonly selected = linkedSignal(() => this.imageUrls()[0]);
}
