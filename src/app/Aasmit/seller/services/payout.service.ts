import { computed, inject, Injectable } from '@angular/core';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { Order } from '@modules/orders/models/order.model';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { OWN_SELLER_ID } from '@shared/data/own-store.data';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { createId } from '@shared/utils/create-id';
import { addDays } from '@shared/utils/dates';
import { EarningState, Payout, SellerEarning } from '../models/payout.model';
import { SellerBankService } from './seller-bank.service';

/**
 * Works out what each seller has earned and follows the payment. Coupons of the store are paid by
 * the store, coupons of the seller by the seller.
 */
@Injectable({ providedIn: 'root' })
export class PayoutService {
  private readonly order = inject(OrderService);
  private readonly returnRequest = inject(ReturnRequestService);
  private readonly cashDeposit = inject(CashDepositService);
  private readonly bank = inject(SellerBankService);
  private readonly settings = inject(MarketplaceSettingsService).settings;
  private readonly records = inject(LocalCollectionService).open<Payout>('payouts', []);

  /** Newest first. */
  readonly payouts = computed(() =>
    [...this.records.all()].sort((a, b) => b.requestedOn.localeCompare(a.requestedOn)),
  );

  payoutsBySeller(sellerId: string): Payout[] {
    return this.payouts().filter((payout) => payout.sellerId === sellerId);
  }

  earnings(sellerId: string, now = new Date()): SellerEarning[] {
    const payouts = this.payoutsBySeller(sellerId).filter(({ status }) => status !== 'rejected');
    return this.order.ordersBySeller(sellerId).flatMap((order): SellerEarning[] => {
      const deliveredOn = this.order.deliveredOn(order);
      if (!deliveredOn) return [];
      const money = this.money(order);
      const payout = payouts.find(({ orderIds }) => orderIds.includes(order.id));
      if (payout) {
        return [{ ...money, order, state: payout.status === 'paid' ? 'paid' : 'requested' }];
      }
      const waitingFor = this.waitingFor(order, deliveredOn, now);
      return [{ ...money, order, state: waitingFor ? 'on-hold' : 'ready', waitingFor }];
    });
  }

  total(sellerId: string, state: EarningState, now = new Date()): number {
    return this.earnings(sellerId, now)
      .filter((earning) => earning.state === state)
      .reduce((sum, earning) => sum + earning.amount, 0);
  }

  /** Asks for every ready order. Returns what is missing, or null when it was sent. */
  request(sellerId: string, now = new Date()): string | null {
    if (sellerId === OWN_SELLER_ID) return 'This is our own store, so nothing has to be paid out.';
    const account = this.bank.accountOf(sellerId);
    if (!account) return 'Add your bank account first.';
    if (!account.isVerified) return 'The Aasmit team is still checking your bank account.';
    const ready = this.earnings(sellerId, now).filter(({ state }) => state === 'ready');
    const amount = ready.reduce((sum, earning) => sum + earning.amount, 0);
    if (amount <= 0) return 'Nothing is ready to be paid.';
    this.records.save({
      id: createId('PAY'),
      sellerId,
      orderIds: ready.map(({ order }) => order.id),
      amount,
      status: 'requested',
      requestedOn: now.toISOString(),
    });
    return null;
  }

  /** Records a bank transfer that was already made. It does not move money. */
  markPaid(id: string, reference: string): void {
    this.decide(id, { status: 'paid', reference, paidOn: new Date().toISOString() });
  }

  /** The orders become ready again. */
  reject(id: string, statusReason: string): void {
    this.decide(id, { status: 'rejected', statusReason });
  }

  private decide(id: string, changes: Partial<Payout>): void {
    if (this.records.find(id)?.status === 'requested') this.records.update(id, changes);
  }

  private waitingFor(order: Order, deliveredOn: string, now: Date): string | undefined {
    const request = this.returnRequest.requestByOrder(order.id);
    if (request && !['completed', 'rejected'].includes(request.status)) return 'Return is open';
    if (!this.cashDeposit.isMoneyReceived(order)) return 'Cash is not deposited yet';
    const until = addDays(deliveredOn, this.settings().payoutHoldDays);
    return now < until ? `Return days, until ${until.toLocaleDateString('en-IN')}` : undefined;
  }

  /** Refunded pieces are not a sale. Our own store pays no commission. */
  private money(order: Order) {
    const request = this.returnRequest.requestByOrder(order.id);
    const isRefunded = request?.status === 'completed' && request.resolution === 'refund';
    const isOwn = order.sellerId === OWN_SELLER_ID;
    let sales = 0;
    let commission = 0;
    for (const line of order.lines) {
      const refunded = isRefunded
        ? (request.lines.find(
            (l) => l.productId === line.productId && l.variantId === line.variantId,
          )?.quantity ?? 0)
        : 0;
      const kept = line.quantity - refunded;
      const ownCoupon = Math.round(((line.sellerDiscount ?? 0) * kept) / line.quantity);
      const amount = line.price * kept - ownCoupon;
      sales += amount;
      if (!isOwn) commission += Math.round((amount * line.commissionPercent) / 100);
    }
    const orderFee = !isOwn && sales ? (order.sellerFee ?? 0) : 0;
    return { sales, commission, orderFee, amount: sales - commission - orderFee };
  }
}
