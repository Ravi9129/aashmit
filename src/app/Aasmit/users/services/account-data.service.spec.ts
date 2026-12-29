import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { SessionService } from '../core/services/session.service';
import { TestUserService } from '../core/services/test-user.service';
import { AccountDataService } from './account-data.service';

describe('AccountDataService', () => {
  const friend = { role: 'customer' as const, name: 'Ravi', accountId: 'CUS-1' };

  it('exports the data without the password', () => {
    localStorage.clear();
    TestBed.inject(TestUserService).add(friend, 'ravi@example.com', 'long-enough');
    TestBed.inject(SessionService).signIn(friend);
    const text = TestBed.inject(AccountDataService).export('CUS-1');
    expect(text).toContain('ravi@example.com');
    expect(text).not.toContain('long-enough');
  });

  it('closes an account only without open orders', () => {
    localStorage.clear();
    const users = TestBed.inject(TestUserService);
    const service = TestBed.inject(AccountDataService);
    const orders = TestBed.inject(OrderService);
    users.add(friend, 'ravi@example.com', 'long-enough');
    TestBed.inject(SessionService).signIn(friend);
    orders.place(sampleOrder({ customerId: 'CUS-1' }));
    expect(service.close('sample-shopper')).toContain('sample account');
    expect(service.close('CUS-1')).toContain('orders are delivered');
    orders.cancel('AAS-TEST', 'Test');
    expect(service.close('CUS-1')).toBeNull();
    expect(users.isTaken('customer', 'ravi@example.com')).toBe(false);
    expect(TestBed.inject(SessionService).customerId()).toBe('');
  });
});
