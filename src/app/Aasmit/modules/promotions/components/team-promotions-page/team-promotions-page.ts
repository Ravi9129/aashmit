import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { FormField } from '@shared/components/form-field/form-field';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { SessionService } from '@users/core/services/session.service';
import { PromotionStatus } from '../../models/promotion.model';
import { PromotionService } from '../../services/promotion.service';

const STATUS_LABELS: Record<PromotionStatus, string> = {
  'in-review': 'Waiting for approval',
  active: 'Shown first',
  stopped: 'Stopped',
};

/** Promoted products of one seller, or of every seller for the master team. */
@Component({
  selector: 'app-team-promotions-page',
  imports: [ConsolePage, DatePipe, EmptyState, FormField],
  templateUrl: './team-promotions-page.html',
  styleUrl: './team-promotions-page.css',
})
export class TeamPromotionsPage {
  private readonly listed = inject(ListedProductService);
  private readonly sellerId = inject(SessionService).sellerId;
  protected readonly promotion = inject(PromotionService);
  protected readonly statusLabels = STATUS_LABELS;
  /** From the route. */
  readonly scope = input.required<'own' | 'all'>();

  protected readonly rows = computed(() =>
    this.promotion
      .promotions()
      .filter(({ sellerId }) => this.scope() === 'all' || sellerId === this.sellerId())
      .map((promotion) => ({
        promotion,
        name: this.listed.productById(promotion.id)?.name ?? promotion.id,
      })),
  );
  private readonly products = computed(() =>
    this.listed
      .productsBySeller(this.scope() === 'all' ? OWN_SELLER_ID : this.sellerId())
      .filter(({ id, status }) => status === 'live' && !this.promotion.isActive(id)),
  );
  protected readonly options = computed(() => [
    { value: '', label: 'Choose a product' },
    ...this.products().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly choice = new FormControl('', { nonNullable: true });

  protected request(): void {
    const product = this.products().find(({ id }) => id === this.choice.value);
    if (!product) return;
    this.promotion.request(product);
    this.choice.reset();
  }
}
