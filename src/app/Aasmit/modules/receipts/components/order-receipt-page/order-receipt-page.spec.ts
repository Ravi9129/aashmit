import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { OrderReceiptPage } from './order-receipt-page';

describe('OrderReceiptPage', () => {
  it('shows the receipt only to the shopper of the order', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const { fixture, element } = await render(OrderReceiptPage, { orderId: 'AAS-TEST' });
    expect(element.textContent).toContain('No receipt');
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const customerId = TestBed.inject(SessionService).customerId();
    TestBed.inject(OrderService).place(sampleOrder({ id: 'MINE', customerId }));
    fixture.componentRef.setInput('orderId', 'MINE');
    await fixture.whenStable();
    expect(element.textContent).toContain('₹1,300');
  });
});
