import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { RewardPointService } from './reward-point.service';

describe('RewardPointService', () => {
  const later = new Date(Date.now() + 30 * 86_400_000);

  it('gives points after the return days, and takes used points away', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const rewards = TestBed.inject(RewardPointService);
    orders.place(sampleOrder({ rewardPercent: 2 }));
    expect(rewards.balance('sample-shopper', later)).toBe(0);
    deliver(orders);
    expect(rewards.balance('sample-shopper')).toBe(0);
    expect(rewards.balance('sample-shopper', later)).toBe(26);

    orders.place(sampleOrder({ id: 'SECOND', pointsUsed: 20 }));
    expect(rewards.balance('sample-shopper', later)).toBe(6);
    orders.cancel('SECOND', 'Changed my mind');
    expect(rewards.balance('sample-shopper', later)).toBe(26);
  });
});
