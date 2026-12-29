import { MasterAccessService } from '../../core/services/master-access.service';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BrandService } from '@modules/brands/services/brand.service';
import { OrderTable } from '@modules/orders/components/order-table/order-table';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { PayoutService } from '@seller/services/payout.service';
import { RefundService } from '@users/services/refund.service';
import { VendorBillService } from '@vendor/services/vendor-bill.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { StatTile } from '@shared/components/stat-tile/stat-tile';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';

/** What waits for the master team. */

@Component({
  selector: 'app-master-dashboard-page',
  imports: [ConsolePage, OrderTable, RouterLink, StatTile],
  templateUrl: './master-dashboard-page.html',
  styleUrl: './master-dashboard-page.css',
})
export class MasterDashboardPage {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly listed = inject(ListedProductService);
  private readonly brand = inject(BrandService);
  private readonly seller = inject(SellerAccountService);
  private readonly refund = inject(RefundService);
  private readonly payout = inject(PayoutService);
  private readonly vendorBill = inject(VendorBillService);
  private readonly cashDeposit = inject(CashDepositService);
  protected readonly access = inject(MasterAccessService);
  protected readonly settings = inject(MarketplaceSettingsService).settings;

  protected readonly tiles = computed(() => {
    const waiting = (items: readonly { status: string }[], status = 'in-review') =>
      items.filter((item) => item.status === status).length;
    return [
      {
        label: 'New orders',
        value: waiting(this.order.orders(), 'placed'),
        path: '/master/orders',
      },
      {
        label: 'Returns to answer',
        value: waiting(this.returnRequest.requests(), 'requested'),
        path: '/master/returns',
      },
      {
        label: 'Products to check',
        value: waiting(this.listed.products()),
        path: '/master/products',
      },
      { label: 'Brands to check', value: waiting(this.brand.requests()), path: '/master/brands' },
      { label: 'Sellers to check', value: waiting(this.seller.sellers()), path: '/master/sellers' },
      {
        label: 'Refunds to pay',
        value: waiting(
          this.refund.refunds().map(({ state }) => ({ status: state })),
          'due',
        ),
        path: '/master/refunds',
      },
      {
        label: 'Payouts to pay',
        value: waiting(this.payout.payouts(), 'requested'),
        path: '/master/payouts',
      },
      {
        label: 'Vendor bills to check',
        value: waiting(this.vendorBill.bills(), 'sent'),
        path: '/master/vendor-bills',
      },
      {
        label: 'COD deposits to check',
        value: waiting(this.cashDeposit.deposits(), 'sent'),
        path: '/master/cash-deposits',
      },
    ].filter(({ path }) => this.access.canOpen(path));
  });
  protected readonly newestOrders = computed(() => this.order.orders().slice(0, 8));
}
