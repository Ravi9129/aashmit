import { DatePipe, DecimalPipe, DOCUMENT } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { AddressCard } from '@modules/orders/components/address-card/address-card';
import { PriceSummary } from '@modules/orders/components/price-summary/price-summary';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { paymentText } from '@modules/orders/utils/payment-text';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { BrandLogo } from '@shared/components/brand-logo/brand-logo';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SITE_CONFIG } from '@shared/data/site.config';
import { optionLabel } from '@shared/utils/product-variants';
import { RefundService } from '@users/services/refund.service';
import { amountInWords } from '../../utils/amount-in-words';
import { receiptNumber } from '../../utils/receipt-number';

/** The receipt itself, with a button to print it or save it as PDF. */
@Component({
  selector: 'app-receipt-document',
  imports: [AddressCard, BrandLogo, DatePipe, DecimalPipe, PriceSummary, StatusBadge],
  templateUrl: './receipt-document.html',
  styleUrl: './receipt-document.css',
})
export class ReceiptDocument {
  private readonly orderService = inject(OrderService);
  private readonly seller = inject(SellerAccountService);
  private readonly refundService = inject(RefundService);
  private readonly document = inject(DOCUMENT);

  readonly order = input.required<Order>();
  protected readonly site = SITE_CONFIG;
  protected readonly optionLabel = optionLabel;

  protected readonly receipt = computed(() => {
    const order = this.order();
    const totals = this.orderService.totals(order);
    return {
      number: receiptNumber(order.id),
      placedOn: this.orderService.placedOn(order),
      totals,
      words: amountInWords(totals.value),
      sellerName: this.seller.sellerById(order.sellerId)?.storeName ?? '',
      payment: paymentText(order),
      isPaid: !totals.total || !!order.onlinePayment || order.status === 'delivered',
    };
  });

  /** Money that was already sent back. */
  protected readonly refund = computed(
    () => this.refundService.refundByOrder(this.order().id)?.payment,
  );

  protected print(): void {
    const page = this.document.defaultView;
    if (!page) return;
    // The browser offers the title as the name of the PDF.
    const { title } = this.document;
    this.document.title = `Receipt ${this.receipt().number}`;
    page.print();
    this.document.title = title;
  }
}
