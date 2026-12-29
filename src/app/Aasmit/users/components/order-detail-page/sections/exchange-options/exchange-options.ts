import { Component, computed, inject, input, output } from '@angular/core';
import { OrderLine } from '@modules/orders/models/order.model';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { optionLabel } from '@shared/utils/product-variants';

export interface ExchangeChoice {
  variantId: string;
  option: string;
}

/** Other sizes and colours of one product that can be sent instead. */
@Component({
  selector: 'app-exchange-options',
  templateUrl: './exchange-options.html',
  styleUrl: './exchange-options.css',
})
export class ExchangeOptions {
  private readonly listed = inject(ListedProductService);

  readonly line = input.required<OrderLine>();
  readonly quantity = input.required<number>();
  readonly chosen = output<ExchangeChoice | null>();

  protected readonly optionLabel = optionLabel;
  protected readonly variants = computed(() =>
    (this.listed.productById(this.line().productId)?.variants ?? []).filter(
      ({ id, stock }) => id !== this.line().variantId && stock >= this.quantity(),
    ),
  );

  protected choose(variantId: string): void {
    const variant = this.variants().find(({ id }) => id === variantId);
    this.chosen.emit(variant ? { variantId, option: optionLabel(variant) } : null);
  }
}
