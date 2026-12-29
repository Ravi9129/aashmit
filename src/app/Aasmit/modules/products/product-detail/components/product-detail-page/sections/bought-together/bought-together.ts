import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Product } from '@shared/models/product.model';
import { optionLabel } from '@shared/utils/product-variants';
import { BoughtTogetherService } from '@modules/products/catalog/services/bought-together.service';
import { CartService } from '@modules/products/bag/services/cart.service';
import { ProductPicture } from '@modules/products/product-cards/components/product-picture/product-picture';

/** A few matching products that go in the bag with one click. */
@Component({
  selector: 'app-bought-together',
  imports: [DecimalPipe, ProductPicture],
  templateUrl: './bought-together.html',
  styleUrl: './bought-together.css',
})
export class BoughtTogether {
  private readonly boughtTogether = inject(BoughtTogetherService);
  private readonly cart = inject(CartService);

  readonly product = input.required<Product>();
  protected readonly optionLabel = optionLabel;

  /** Kept while the shopper chooses, and made new for the next product. */
  protected readonly choices = linkedSignal(() =>
    this.boughtTogether.productsFor(this.product()).map((product) => {
      const variants = product.variants.filter(({ stock }) => stock > 0);
      return { product, variants, variantId: variants[0].id, isChosen: true };
    }),
  );
  private readonly chosen = computed(() => this.choices().filter(({ isChosen }) => isChosen));
  protected readonly count = computed(() => this.chosen().length);
  protected readonly total = computed(() =>
    this.chosen().reduce((sum, { product }) => sum + product.price, 0),
  );

  protected change(productId: string, changes: { isChosen?: boolean; variantId?: string }): void {
    this.choices.update((choices) =>
      choices.map((choice) =>
        choice.product.id === productId ? { ...choice, ...changes } : choice,
      ),
    );
  }

  protected addToBag(): void {
    this.chosen().forEach(({ product, variantId }) => this.cart.add(product, variantId));
    this.cart.isOpen.set(true);
  }
}
