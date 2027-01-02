import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { OrderStatusId } from '@modules/orders/models/order.model';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { TeamProductService } from '@modules/products/catalog/services/team-product.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { PayoutService } from '../../services/payout.service';
import { SellerCompanyService } from '../../services/seller-company.service';
import { ShopperLimitsService } from '@modules/products/catalog/services/shopper-limits.service';

@Component({
  selector: 'app-seller-dashboard-page',
  imports: [ConsolePage, DecimalPipe, OrderTable, RouterLink, StatTile],
  templateUrl: './seller-dashboard-page.html',
  styleUrl: './seller-dashboard-page.css',
})
export class SellerDashboardPage {
  protected readonly limits = inject(ShopperLimitsService).limits;
  private readonly teamOrder = inject(TeamOrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly company = inject(SellerCompanyService).company.value;

  protected readonly isAway = computed(() => !!this.company()?.isAway);
  private readonly placed = this.waiting('placed');
  private readonly confirmed = this.waiting('confirmed');
  protected readonly toPackCount = computed(
    () => this.placed.value().total + this.confirmed.value().total,
  );
  protected readonly newOrders = computed(() => [
    ...this.placed.value().items,
    ...this.confirmed.value().items,
  ]);
  protected readonly openReturns = this.returnRequest.requests(
    () => 'own',
    () => ({ status: 'requested', pageSize: 1 }),
  );
  private readonly products = inject(TeamProductService).own();
  protected readonly liveCount = computed(
    () => this.products.value().items.filter(({ status }) => status === 'live').length,
  );
  protected readonly lowStockCount = computed(
    () =>
      this.products
        .value()
        .items.flatMap(({ colors }) => colors.flatMap(({ variants }) => variants))
        .filter(({ stock }) => stock <= this.limits().lowStock).length,
  );
  protected readonly amounts = inject(PayoutService).amounts();

  private waiting(status: OrderStatusId) {
    return this.teamOrder.orders(
      () => 'own',
      () => ({ status, pageSize: 24, isOldestFirst: true }),
    );
  }
}
