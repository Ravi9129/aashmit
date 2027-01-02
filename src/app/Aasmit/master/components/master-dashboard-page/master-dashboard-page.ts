import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { MasterAccessService } from '../../core/services/master-access.service';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { WaitingCountService } from '../../services/waiting-count.service';

/** What waits, and the page where it is done. */
const WAITING = [
  { label: 'New orders', list: '/master/orders', status: 'placed' },
  { label: 'Returns to answer', list: '/master/returns', status: 'requested' },
  { label: 'Products to check', list: '/master/products', status: 'in-review' },
  {
    label: 'Brands to check',
    list: '/master/brand-requests',
    status: 'in-review',
    path: '/master/brands',
  },
  { label: 'Sellers to check', list: '/master/sellers', status: 'in-review' },
  { label: 'Refunds to pay', list: '/master/refunds', status: 'due' },
  { label: 'Payouts to pay', list: '/master/payouts', status: 'requested' },
  { label: 'Vendor bills to check', list: '/master/vendor-bills', status: 'sent' },
  { label: 'COD deposits to check', list: '/master/cash-deposits', status: 'sent' },
];

@Component({
  selector: 'app-master-dashboard-page',
  imports: [ConsolePage, OrderTable, RouterLink, StatTile],
  templateUrl: './master-dashboard-page.html',
  styleUrl: './master-dashboard-page.css',
})
export class MasterDashboardPage {
  private readonly waitingCount = inject(WaitingCountService);
  protected readonly access = inject(MasterAccessService);
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  /** Only what this person may open. */
  private readonly lists = WAITING.map((item) => ({ ...item, path: item.path ?? item.list }))
    .filter(({ path }) => this.access.canOpen(path))
    .map((item) => ({ ...item, data: this.waitingCount.count(item.list, item.status) }));
  protected readonly tiles = computed(() =>
    this.lists.map(({ label, path, data }) => ({ label, path, value: data.value().total })),
  );
  protected readonly newestOrders = inject(TeamOrderService).orders(
    () => 'all',
    () => (this.access.canOpen('/master/orders') ? { pageSize: 8 } : undefined),
  );
}
