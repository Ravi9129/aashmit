import { DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AddressCard } from '@modules/orders/components/address-card/address-card';
import { TeamScope } from '@modules/orders/models/team-scope.model';
import { OrderService } from '@modules/orders/services/order.service';
import { TeamOrderService } from '@modules/orders/services/team-order.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { optionLabel } from '@shared/utils/product-variants';
import { ParcelBarcode } from '../parcel-barcode/parcel-barcode';

/** Label for the parcel. The inputs come from the route. */
@Component({
  selector: 'app-shipping-label-page',
  imports: [AddressCard, ConsolePage, DecimalPipe, EmptyState, ParcelBarcode, RouterLink],
  templateUrl: './shipping-label-page.html',
  styleUrl: './shipping-label-page.css',
})
export class ShippingLabelPage {
  private readonly teamOrder = inject(TeamOrderService);
  private readonly orderService = inject(OrderService);
  private readonly seller = inject(SellerAccountService);
  private readonly document = inject(DOCUMENT);

  readonly orderId = input.required<string>();
  readonly scope = input.required<TeamScope>();
  readonly basePath = input.required<string>();
  protected readonly optionLabel = optionLabel;

  protected readonly label = computed(() => {
    const order = this.teamOrder.orders(this.scope()).find(({ id }) => id === this.orderId());
    if (!order || order.status === 'cancelled') return undefined;
    const isCash = order.paymentMethod === 'cash-on-delivery';
    return {
      order,
      seller: this.seller.sellerById(order.sellerId),
      toCollect: isCash ? this.orderService.totals(order).total : 0,
    };
  });

  protected print(): void {
    this.document.defaultView?.print();
  }
}
