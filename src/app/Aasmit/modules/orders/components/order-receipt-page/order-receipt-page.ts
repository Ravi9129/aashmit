import { DatePipe, DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { EmptyState } from '@shared/components/empty-state/empty-state';
import { SITE_CONFIG } from '@shared/data/site.config';
import { optionLabel } from '@shared/utils/product-variants';
import { SessionService } from '@users/core/services/session.service';
import { OrderService } from '../../services/order.service';
import { paymentText } from '../../utils/payment-text';
import { AddressCard } from '../address-card/address-card';
import { PriceSummary } from '../price-summary/price-summary';

/** Receipt of one order, made for printing or saving as PDF. */
@Component({
  selector: 'app-order-receipt-page',
  imports: [AddressCard, DatePipe, DecimalPipe, EmptyState, PriceSummary, RouterLink],
  templateUrl: './order-receipt-page.html',
  styleUrl: './order-receipt-page.css',
})
export class OrderReceiptPage {
  private readonly orderService = inject(OrderService);
  private readonly seller = inject(SellerAccountService);
  private readonly customerId = inject(SessionService).customerId;
  private readonly document = inject(DOCUMENT);

  /** From the address. */
  readonly orderId = input.required<string>();
  protected readonly site = SITE_CONFIG;
  protected readonly optionLabel = optionLabel;
  protected readonly paymentText = paymentText;

  protected readonly receipt = computed(() => {
    const order = this.orderService.orderById(this.orderId());
    if (order?.customerId !== this.customerId() || order.status === 'cancelled') return undefined;
    return {
      order,
      placedOn: this.orderService.placedOn(order),
      totals: this.orderService.totals(order),
      sellerName: this.seller.sellerById(order.sellerId)?.storeName ?? '',
    };
  });

  protected print(): void {
    this.document.defaultView?.print();
  }
}
