import { Component, computed, inject, signal } from '@angular/core';
import { LOW_STOCK } from '@modules/products/catalog/data/stock-levels.data';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { optionLabel } from '@shared/utils/product-variants';
import { SessionService } from '@users/core/services/session.service';

/** Stock of every colour and size. */

@Component({
  selector: 'app-stock-page',
  imports: [ConsolePage, EmptyState, ToggleField],
  templateUrl: './stock-page.html',
  styleUrl: './stock-page.css',
})
export class StockPage {
  private readonly listed = inject(ListedProductService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly lowStock = LOW_STOCK;
  protected readonly optionLabel = optionLabel;
  protected readonly onlyLow = signal(false);

  protected readonly rows = computed(() =>
    this.listed
      .productsBySeller(this.sellerId())
      .flatMap((product) => product.variants.map((variant) => ({ product, variant })))
      .filter(({ variant }) => !this.onlyLow() || variant.stock <= LOW_STOCK),
  );

  protected setStock(productId: string, variantId: string, value: string): void {
    if (value !== '') this.listed.setStock(productId, variantId, Number(value));
  }
}
