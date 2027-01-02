import { Component, computed, inject, input, output } from '@angular/core';
import { OrderLine } from '@modules/orders/models/order.model';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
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
  private readonly catalog = inject(CatalogService);

  readonly line = input.required<OrderLine>();
  readonly quantity = input.required<number>();
  readonly chosen = output<ExchangeChoice | null>();

  protected readonly optionLabel = optionLabel;
  protected readonly variants = computed(() =>
    (this.catalog.productById(this.line().productId)?.variants ?? []).filter(
      ({ id, stock }) => id !== this.line().variantId && stock >= this.quantity(),
    ),
  );

  protected choose(variantId: string): void {
    const variant = this.variants().find(({ id }) => id === variantId);
    this.chosen.emit(variant ? { variantId, option: optionLabel(variant) } : null);
  }
}
