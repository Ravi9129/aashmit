import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@shared/models/product.model';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';
import { ProductPrice } from '@modules/products/product-cards/components/product-price/product-price';

/** Name, price and links to the parts of the page. Shows once the buy buttons are out of sight. */
@Component({
  selector: 'app-buy-bar',
  imports: [ProductPicture, ProductPrice, RouterLink],
  templateUrl: './buy-bar.html',
  styleUrl: './buy-bar.css',
})
export class BuyBar {
  readonly product = input.required<Product>();
  /** The block with the buy buttons. */
  readonly watched = input.required<HTMLElement>();
  protected readonly isVisible = signal(false);
  protected readonly links = [
    { label: 'Details', fragment: 'details' },
    { label: 'Reviews', fragment: 'reviews' },
    { label: 'Questions', fragment: 'questions' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(([entry]) =>
        this.isVisible.set(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      );
      observer.observe(this.watched());
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected backToOptions(): void {
    this.watched().scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
