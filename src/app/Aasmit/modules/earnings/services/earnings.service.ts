import { inject, Injectable } from '@angular/core';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { SellerEarning } from '@seller/models/payout.model';
import { PayoutService } from '@seller/services/payout.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { addDays } from '@shared/utils/dates';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { receivedPieces } from '@vendor/utils/received-pieces';
import { EarningsSummary } from '../models/earnings-summary.model';

/** Adds up the money that stays with Aasmit. */
@Injectable({ providedIn: 'root' })
export class EarningsService {
  private readonly order = inject(OrderService);
  private readonly payout = inject(PayoutService);
  private readonly seller = inject(SellerAccountService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly purchaseOrder = inject(PurchaseOrderService);

  /** Orders delivered and stock received in the last days. */
  summary(days: number, now = new Date()): EarningsSummary {
    const from = addDays(now.toISOString(), -days).toISOString();
    const earnings = this.seller
      .sellers()
      .flatMap(({ id }) => this.payout.earnings(id, now))
      .filter(({ order }) => this.order.deliveredOn(order)! >= from);
    const sum = (amountOf: (earning: SellerEarning) => number) =>
      earnings.reduce((total, earning) => total + amountOf(earning), 0);
    const isOwn = ({ order }: SellerEarning) => order.sellerId === OWN_SELLER_ID;

    const ownSales = sum((earning) =>
      isOwn(earning) ? earning.sales - this.givenDiscount(earning.order) : 0,
    );
    const commission = sum((earning) => earning.commission);
    const sellerFees = sum((earning) => earning.orderFee);
    const charges = sum(
      ({ order }) => order.shipping + (order.cashFee ?? 0) + (order.gift?.fee ?? 0),
    );
    const discounts = sum((earning) => (isOwn(earning) ? 0 : this.givenDiscount(earning.order)));
    const stockCost = this.purchaseOrder
      .purchaseOrders()
      .filter(({ status, receivedOn }) => status === 'received' && (receivedOn ?? '') >= from)
      .reduce((total, order) => total + receivedPieces(order) * order.unitCost, 0);
    return {
      orders: earnings.length,
      ownSales,
      commission,
      sellerFees,
      charges,
      discounts,
      stockCost,
      left: ownSales + commission + sellerFees + charges - discounts - stockCost,
    };
  }

  /** Coupons, points and quantity offers that Aasmit pays, without refunded pieces. */
  private givenDiscount(order: Order): number {
    return order.lines.reduce((total, line) => {
      const kept = line.quantity - this.returnRequest.refundedPieces(order.id, line);
      const given = line.discount - (line.sellerDiscount ?? 0);
      return total + Math.round((given * kept) / line.quantity);
    }, 0);
  }
}
