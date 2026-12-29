import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { inviteCode } from '../utils/invite-code';
import { ReferralService } from './referral.service';

describe('ReferralService', () => {
  it('pays both after the return days of the first order', () => {
    localStorage.clear();
    const service = TestBed.inject(ReferralService);
    const orders = TestBed.inject(OrderService);
    expect(service.isValidCode('NOPE')).toBe(false);
    service.join('friend', 'Ravi', inviteCode('sample-shopper').toLowerCase());
    orders.place(sampleOrder({ customerId: 'friend' }));
    deliver(orders);
    expect(service.rewards('sample-shopper')[0]).toMatchObject({
      label: 'Ravi joined',
      amount: 100,
      readyOn: undefined,
    });
    const later = new Date(Date.now() + 30 * 86_400_000);
    expect(service.rewards('sample-shopper', later)[0].readyOn).toBeDefined();
    expect(service.rewards('friend', later)[0].readyOn).toBeDefined();
  });
});
