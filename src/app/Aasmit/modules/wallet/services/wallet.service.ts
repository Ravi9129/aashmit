import { inject, Injectable } from '@angular/core';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { ReferralService } from '@modules/referrals/services/referral.service';
import { WalletEntry } from '../models/wallet-entry.model';

/**
 * Money a shopper can spend in the store. Every entry is worked out from gift cards, invites and
 * orders, so the balance can never go out of step.
 */
@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly giftCard = inject(GiftCardService);
  private readonly referral = inject(ReferralService);
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);

  /** Newest first. A cancelled order simply no longer takes money from the wallet. */
  entries(customerId: string, now = new Date()): WalletEntry[] {
    if (!customerId) return [];
    const cards = this.giftCard
      .redeemedBy(customerId)
      .map(({ id, amount, redeemedOn }): WalletEntry => ({
        id,
        label: `Gift card ending in ${id.slice(-4)}`,
        amount,
        on: redeemedOn ?? '',
      }));
    const invites = this.referral
      .rewards(customerId, now)
      .flatMap(({ id, label, amount, readyOn }): WalletEntry[] =>
        readyOn ? [{ id: `invite-${id}`, label, amount, on: readyOn }] : [],
      );
    const orders = this.order
      .ordersByCustomer(customerId)
      .filter(({ status }) => status !== 'cancelled')
      .flatMap((order) => this.orderEntries(order));
    return [...cards, ...invites, ...orders].sort((a, b) => b.on.localeCompare(a.on));
  }

  balance(customerId: string, now = new Date()): number {
    const sum = this.entries(customerId, now).reduce((total, { amount }) => total + amount, 0);
    return Math.max(sum, 0);
  }

  private orderEntries(order: Order): WalletEntry[] {
    const path = `/orders/${order.id}`;
    const used = order.walletUsed ?? 0;
    const request = this.returnRequest.requestByOrder(order.id);
    // Cash or online money goes back first, the rest returns to the wallet.
    const returned =
      request?.status === 'completed'
        ? Math.max(request.refundAmount - this.order.totals(order).total, 0)
        : 0;
    return [
      ...(used
        ? [
            {
              id: order.id,
              label: `Order ${order.id}`,
              amount: -used,
              on: this.order.placedOn(order),
              path,
            },
          ]
        : []),
      ...(returned && request
        ? [
            {
              id: request.id,
              label: `Return of order ${order.id}`,
              amount: returned,
              on: request.statusOn ?? request.requestedOn,
              path,
            },
          ]
        : []),
    ];
  }
}
