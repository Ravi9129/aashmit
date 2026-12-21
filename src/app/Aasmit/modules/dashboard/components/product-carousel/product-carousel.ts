import { Component, ElementRef, input, viewChild } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { Icon } from '@shared/components/icon/icon';
import { ProductCard } from '../product-card/product-card';
import { SectionHeading } from '@shared/components/section-heading/section-heading';

@Component({
  selector: 'app-product-carousel',
  imports: [Icon, ProductCard, SectionHeading],
  templateUrl: './product-carousel.html',
  styleUrl: './product-carousel.css',
})
export class ProductCarousel {
  readonly heading = input.required<string>();
  readonly headingId = input.required<string>();
  readonly products = input.required<readonly Product[]>();

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected scroll(direction: 1 | -1): void {
    const element = this.track().nativeElement;
    element.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: 'smooth' });
  }
}
