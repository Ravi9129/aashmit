import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { FullLook } from '@pages/models/home-content.model';
import { ProductArtwork } from '@modules/dashboard/components/product-artwork/product-artwork';
import { Product } from '@shared/models/product.model';
import { CartService } from '@modules/dashboard/services/cart.service';

@Component({
  selector: 'app-full-look-banner',
  imports: [DecimalPipe, ProductArtwork],
  templateUrl: './full-look-banner.html',
  styleUrl: './full-look-banner.css',
})
export class FullLookBanner {
  private readonly cart = inject(CartService);

  readonly look = input.required<FullLook>();
  readonly products = input.required<readonly Product[]>();
  protected readonly total = computed(() =>
    this.products().reduce((sum, product) => sum + product.price, 0),
  );

  protected addAll(): void {
    this.products().forEach((product) => this.cart.add(product));
    this.cart.isOpen.set(true);
  }
}
