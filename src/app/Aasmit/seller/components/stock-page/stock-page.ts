import { Component, computed, inject, signal } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { optionLabel } from '@shared/utils/product-variants';
import { ShopperLimitsService } from '@modules/products/catalog/services/shopper-limits.service';

@Component({
  selector: 'app-stock-page',
  imports: [ConsolePage, EmptyState, ToggleField],
  templateUrl: './stock-page.html',
  styleUrl: './stock-page.css',
})
export class StockPage {
  protected readonly limits = inject(ShopperLimitsService).limits;
  private readonly teamProduct = inject(TeamProductService);

  protected readonly products = this.teamProduct.own();
  protected readonly action = new ApiAction();
  protected readonly onlyLow = signal(false);
  protected readonly rows = computed(() =>
    this.products
      .value()
      .items.flatMap(({ name, colors }) =>
        colors.flatMap((color) =>
          color.variants.map((variant) => ({
            name,
            option: optionLabel({ color: color.name, size: variant.size ?? undefined }),
            variant,
          })),
        ),
      )
      .filter(({ variant }) => !this.onlyLow() || variant.stock <= this.limits().lowStock),
  );

  protected async setStock(productVariantId: number, value: string): Promise<void> {
    if (value === '') return;
    await this.action.run(() => this.teamProduct.setStock(productVariantId, Number(value)));
    this.products.reload();
  }
}
