import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { PictureZoom } from '@modules/products/product-viewer/components/picture-zoom/picture-zoom';
import { SpinViewer } from '@modules/products/product-viewer/components/spin-viewer/spin-viewer';
import { ViewerDialog } from '@modules/products/product-viewer/components/viewer-dialog/viewer-dialog';
import { Icon } from '@shared/components/icon/icon';
import { Product } from '@shared/models/product.model';
import { pictureOf } from '@shared/utils/product-variants';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';

/** Main picture with zoom, the 360° view and small pictures below. Without photos it shows the drawing. */

@Component({
  selector: 'app-product-gallery',
  imports: [Icon, PictureZoom, ProductPicture, SpinViewer, ViewerDialog],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
})
export class ProductGallery {
  readonly product = input.required<Product>();
  readonly color = input.required<string>();

  private readonly chosenColor = computed(() =>
    this.product().colors.find(({ name }) => name === this.color()),
  );
  protected readonly spinImageUrls = computed(() => this.chosenColor()?.spinImageUrls ?? []);
  protected readonly imageUrls = computed<(string | undefined)[]>(() => {
    const color = this.chosenColor();
    return color?.imageUrls?.length ? color.imageUrls : [this.picture().imageUrl];
  });
  protected readonly picture = computed(() => pictureOf(this.product(), this.color()));
  /** Back to the first picture when the colour changes. */
  protected readonly selected = linkedSignal(() => this.imageUrls()[0]);
  protected readonly isSpinning = linkedSignal({
    source: () => this.product().id,
    computation: () => false,
  });
  protected readonly isFullScreen = signal(false);

  protected showPicture(url: string | undefined): void {
    this.selected.set(url);
    this.isSpinning.set(false);
  }
}
