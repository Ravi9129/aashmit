import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { Product } from '@shared/models/product.model';
import { SessionService } from '@users/core/services/session.service';
import { DealService } from '../../services/deal.service';
import { DealEditor } from '../deal-editor/deal-editor';

/** Deals of one seller, or of every seller for the master team. The scope comes from the route. */
@Component({
  selector: 'app-team-deals-page',
  imports: [ConsolePage, DatePipe, DealEditor, DecimalPipe, EmptyState],
  templateUrl: './team-deals-page.html',
  styleUrl: './team-deals-page.css',
})
export class TeamDealsPage {
  private readonly deal = inject(DealService);
  private readonly listed = inject(ListedProductService);
  private readonly sellerId = inject(SessionService).sellerId;

  readonly scope = input.required<'own' | 'all'>();
  protected readonly problem = signal<string | null>(null);

  /** The master team starts deals for the Aasmit store only, because the price cut is the seller's. */
  protected readonly products = computed(() =>
    this.listed
      .productsBySeller(this.scope() === 'all' ? OWN_SELLER_ID : this.sellerId())
      .filter(({ status }) => status === 'live'),
  );
  protected readonly rows = computed(() =>
    this.deal
      .deals()
      .filter(({ sellerId }) => this.scope() === 'all' || sellerId === this.sellerId())
      .map((deal) => ({
        deal,
        name: this.listed.productById(deal.id)?.name ?? deal.id,
        isActive: this.deal.isActive(deal),
      })),
  );

  protected start({ product, price, endsOn }: { product: Product; price: number; endsOn: string }) {
    this.problem.set(this.deal.start(product, price, endsOn));
  }

  protected stop(id: string): void {
    this.deal.stop(id);
  }
}
