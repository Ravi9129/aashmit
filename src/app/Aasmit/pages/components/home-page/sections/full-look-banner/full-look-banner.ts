import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FullLook } from '@pages/models/home-content.model';
import { ProductArtwork } from '@modules/products/product-cards/components/product-artwork/product-artwork';
import { Product, ProductVariant } from '@shared/models/product.model';
import { CartService } from '@modules/products/bag/services/cart.service';

@Component({
  selector: 'app-full-look-banner',
  imports: [DecimalPipe, ProductArtwork, RouterLink],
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

  /** Chosen variant for each product that comes in sizes. */
  private readonly choices = signal<Record<string, string>>({});
  protected readonly problem = signal('');

  /** Sizes of the first colour, which is the one in the picture. */
  protected sizes(product: Product): ProductVariant[] {
    return product.variants.filter(({ color, size }) => size && color === product.colors[0].name);
  }

  protected choose(productId: string, variantId: string): void {
    this.problem.set('');
    this.choices.update((choices) => ({ ...choices, [productId]: variantId }));
  }

  protected addAll(): void {
    const missing = this.products().find(
      (product) => this.sizes(product).length && !this.choices()[product.id],
    );
    if (missing) {
      this.problem.set(`Choose a size for ${missing.name}.`);
      return;
    }
    this.products().forEach((product) => this.cart.add(product, this.choices()[product.id]));
    this.cart.isOpen.set(true);
  }
}
