import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { PayoutService } from '@seller/services/payout.service';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { LOW_STOCK } from '@modules/products/data/stock-levels.data';
import { ListedProductService } from '@modules/products/services/listed-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { SessionService } from '@users/core/services/session.service';

@Component({
  selector: 'app-seller-dashboard-page',
  imports: [ConsolePage, DecimalPipe, OrderTable, StatTile],
  templateUrl: './seller-dashboard-page.html',
  styleUrl: './seller-dashboard-page.css',
})
export class SellerDashboardPage {
  private readonly teamOrder = inject(TeamOrderService);
  private readonly listed = inject(ListedProductService);
  private readonly payout = inject(PayoutService);
  private readonly sellerId = inject(SessionService).sellerId;

  protected readonly orders = computed(() => this.teamOrder.orders('own'));
  protected readonly newOrders = computed(() =>
    this.orders().filter(({ status }) => ['placed', 'confirmed'].includes(status)),
  );
  protected readonly openReturns = computed(
    () => this.teamOrder.returns('own').filter(({ status }) => status === 'requested').length,
  );
  private readonly products = computed(() => this.listed.productsBySeller(this.sellerId()));
  protected readonly liveCount = computed(
    () => this.products().filter(({ status }) => status === 'live').length,
  );
  protected readonly lowStockCount = computed(
    () =>
      this.products()
        .flatMap(({ variants }) => variants)
        .filter(({ stock }) => stock <= LOW_STOCK).length,
  );
  protected readonly ready = computed(() => this.payout.total(this.sellerId(), 'ready'));
}
