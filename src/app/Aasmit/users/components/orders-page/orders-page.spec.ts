import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { TEST_USERS } from '../../core/data/test-users.data';
import { SessionService } from '../../core/services/session.service';
import { OrdersPage } from './orders-page';

describe('OrdersPage', () => {
  it('lists only the orders of the signed-in shopper', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(OrderService).place(sampleOrder());
    TestBed.inject(OrderService).place(sampleOrder({ id: 'AAS-OTHER', customerId: 'other' }));
    const fixture = TestBed.createComponent(OrdersPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-order-card').length).toBe(1);
  });
});
