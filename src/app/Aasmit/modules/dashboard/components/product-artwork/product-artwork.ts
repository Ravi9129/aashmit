import { Component, computed, input } from '@angular/core';
import { ProductArtwork as ProductArtworkModel } from '@shared/models/product.model';
import { ARTWORK_SHAPES } from './product-artwork.shapes';

const JEWELLERY_KINDS: readonly string[] = ['necklace', 'earrings', 'ring', 'bangles'];

/** Illustration of a product type in the product's own colours. Decorative only. */
@Component({
  selector: 'app-product-artwork',
  templateUrl: './product-artwork.html',
  styleUrl: './product-artwork.css',
})
export class ProductArtwork {
  readonly artwork = input.required<ProductArtworkModel>();
  protected readonly shapes = computed(() => ARTWORK_SHAPES[this.artwork().kind]);
  /** Defined in ArtworkFilters. */
  protected readonly filter = computed(() =>
    JEWELLERY_KINDS.includes(this.artwork().kind) ? 'url(#artwork-metal)' : 'url(#artwork-fabric)',
  );
}
