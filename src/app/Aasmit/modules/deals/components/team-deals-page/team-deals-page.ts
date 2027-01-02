import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ApiAction } from '@shared/api/utils/api-action';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { DealStart } from '../../models/deal-start.model';
import { DealEditor } from '../deal-editor/deal-editor';
import { DealService } from '../../services/deal.service';

/** Deals of one seller, or of every seller for the master team. The scope comes from the route. */
@Component({
  selector: 'app-team-deals-page',
  imports: [ConsolePage, DatePipe, DealEditor, DecimalPipe, EmptyState],
  templateUrl: './team-deals-page.html',
  styleUrl: './team-deals-page.css',
})
export class TeamDealsPage {
  private readonly teamProduct = inject(TeamProductService);
  private readonly deal = inject(DealService);

  readonly scope = input.required<'own' | 'all'>();
  private readonly ownProducts = this.teamProduct.own(
    () => ({}),
    () => this.scope() === 'own',
  );
  private readonly allDeals = this.deal.deals(() => this.scope() === 'all');
  protected readonly list = computed(() =>
    this.scope() === 'own' ? this.ownProducts : this.allDeals,
  );
  protected readonly action = new ApiAction();
  /** A seller starts deals, because the price cut is the seller's. */
  protected readonly products = computed(() =>
    this.ownProducts.value().items.filter(({ status }) => status === 'live'),
  );
  protected readonly rows = computed(() =>
    this.list()
      .value()
      .items.flatMap(({ productId, name, deal }) => (deal ? [{ productId, name, deal }] : [])),
  );

  protected async start({ productId, price, endsAt }: DealStart): Promise<void> {
    await this.action.run(() => this.deal.start(productId, price, endsAt));
    this.list().reload();
  }

  protected async stop(productId: number): Promise<void> {
    await this.action.run(() => this.deal.stop(this.scope(), productId));
    this.list().reload();
  }
}
