import { TestBed } from '@angular/core/testing';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { WalletService } from './wallet.service';

describe('WalletService', () => {
  const setup = () => {
    localStorage.clear();
    const cards = TestBed.inject(GiftCardService);
    const { id } = cards.create('x', { amount: 500, recipientName: 'A', message: '' }, 'T1');
    cards.redeem(id, 'sample-shopper');
    return { wallet: TestBed.inject(WalletService), orders: TestBed.inject(OrderService) };
  };

  it('gives the money back when an order is cancelled', () => {
    const { wallet, orders } = setup();
    expect(wallet.balance('sample-shopper')).toBe(500);
    orders.place(sampleOrder({ walletUsed: 300 }));
    expect(wallet.balance('sample-shopper')).toBe(200);
    orders.cancel('AAS-TEST', 'Changed my mind');
    expect(wallet.balance('sample-shopper')).toBe(500);
    expect(wallet.balance('')).toBe(0);
  });

  it('returns only what cash did not pay', () => {
    const { wallet, orders } = setup();
    const returns = TestBed.inject(ReturnRequestService);
    orders.place(sampleOrder({ walletUsed: 300 }));
    deliver(orders);
    const order = orders.orderById('AAS-TEST')!;
    const [{ productId, variantId, name, color, quantity }] = order.lines;
    returns.request(order, {
      lines: [{ productId, variantId, name, color, quantity }],
      reason: 'Wrong size or fit',
      note: '',
      resolution: 'refund',
    });
    const { id } = returns.requestByOrder(order.id)!;
    returns.setStatus(id, 'approved');
    returns.setStatus(id, 'picked-up');
    returns.setStatus(id, 'completed');
    // ₹1,300 order: ₹1,000 was cash, so ₹300 comes back here.
    expect(wallet.balance('sample-shopper')).toBe(500);
  });
});
