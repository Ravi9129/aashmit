import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { MembershipService } from './membership.service';

describe('MembershipService', () => {
  it('counts delivered orders only and adds points for the level', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const membership = TestBed.inject(MembershipService);
    const shopper = 'sample-shopper';
    orders.place(sampleOrder());
    membership.change('silver', { from: 1000 });
    expect(membership.levelOf(shopper).id).toBe('member');
    expect(membership.rewardPercent(shopper)).toBe(2);
    deliver(orders);
    expect(membership.spent(shopper)).toBe(1300);
    expect(membership.levelOf(shopper).id).toBe('silver');
    expect(membership.nextLevel(shopper)?.id).toBe('gold');
    expect(membership.rewardPercent(shopper)).toBe(3);
  });
});
