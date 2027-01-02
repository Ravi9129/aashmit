import { Component, computed, inject, input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { PromotionStatus } from '@modules/products/catalog/models/team-product.model';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { PromotionService } from '../../services/promotion.service';

const STATUS_LABELS: Record<PromotionStatus, string> = {
  'in-review': 'Waiting for approval',
  active: 'Shown first',
  stopped: 'Stopped',
};

/** Promoted products of one seller, or of every seller for the master team. */
@Component({
  selector: 'app-team-promotions-page',
  imports: [ConsolePage, EmptyState, FormField],
  templateUrl: './team-promotions-page.html',
  styleUrl: './team-promotions-page.css',
})
export class TeamPromotionsPage {
  private readonly teamProduct = inject(TeamProductService);
  private readonly promotion = inject(PromotionService);

  /** From the route. */
  readonly scope = input.required<'own' | 'all'>();
  private readonly ownProducts = this.teamProduct.own(
    () => ({}),
    () => this.scope() === 'own',
  );
  private readonly allPromotions = this.promotion.promotions(() => this.scope() === 'all');
  protected readonly list = computed(() =>
    this.scope() === 'own' ? this.ownProducts : this.allPromotions,
  );
  protected readonly action = new ApiAction();
  protected readonly statusLabels = STATUS_LABELS;
  protected readonly rows = computed(() =>
    this.list()
      .value()
      .items.flatMap(({ productId, name, storeName, promotionStatus }) =>
        promotionStatus ? [{ productId, name, storeName, status: promotionStatus }] : [],
      ),
  );
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.ownProducts
      .value()
      .items.filter(
        ({ status, promotionStatus }) =>
          status === 'live' && (!promotionStatus || promotionStatus === 'stopped'),
      )
      .map(({ productId, name }) => ({ value: `${productId}`, label: name })),
  ]);
  protected readonly choice = new FormControl('', { nonNullable: true });

  protected async request(): Promise<void> {
    const productId = Number(this.choice.value);
    if (!productId) return;
    await this.save(() => this.promotion.request(productId));
    this.choice.reset();
  }

  protected approve(productId: number): Promise<void> {
    return this.save(() => this.promotion.setStatus(productId, 'active'));
  }

  protected stop(productId: number): Promise<void> {
    return this.save(() =>
      this.scope() === 'own'
        ? this.promotion.stop(productId)
        : this.promotion.setStatus(productId, 'stopped'),
    );
  }

  private async save(work: () => Promise<void>): Promise<void> {
    await this.action.run(work);
    this.list().reload();
  }
}
