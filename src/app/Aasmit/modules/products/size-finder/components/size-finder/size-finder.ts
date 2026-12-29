import { Component, computed, input, output, signal } from '@angular/core';
import { SizeGuideTable } from '@modules/products/size-guide/models/size-guide.model';
import { Product } from '@shared/models/product.model';
import { suggestSize } from '../../utils/suggest-size';

/** Turns a body measure into a size of this product. */
@Component({
  selector: 'app-size-finder',
  templateUrl: './size-finder.html',
  styleUrl: './size-finder.css',
})
export class SizeFinder {
  readonly product = input.required<Product>();
  readonly guide = input.required<SizeGuideTable>();
  readonly chosen = output<string>();
  protected readonly part = computed(() => this.guide().columns[1].toLowerCase());
  protected readonly measure = signal<number | null>(null);
  protected readonly size = computed(() => {
    const measure = this.measure();
    const size = measure ? suggestSize(this.guide(), measure) : null;
    return size && this.product().variants.some((variant) => variant.size === size) ? size : null;
  });

  protected find(value: string): void {
    this.measure.set(Number(value) || null);
  }
}
