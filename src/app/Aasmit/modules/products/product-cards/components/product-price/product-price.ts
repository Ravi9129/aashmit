import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-product-price',
  imports: [DecimalPipe],
  templateUrl: './product-price.html',
  styleUrl: './product-price.css',
})
export class ProductPrice {
  readonly price = input.required<number>();
  readonly compareAtPrice = input<number>();

  protected readonly percentOff = computed(() => {
    const original = this.compareAtPrice();
    return original && original > this.price()
      ? Math.floor(((original - this.price()) / original) * 100)
      : 0;
  });
}
