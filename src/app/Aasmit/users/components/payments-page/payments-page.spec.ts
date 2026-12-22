import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { SessionService } from '../../core/services/session.service';
import { PaymentsPage } from './payments-page';

describe('PaymentsPage', () => {
  it('shows only the payments of the signed-in shopper', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    orders.place(sampleOrder({ id: 'OTHER', customerId: 'someone' }));
    TestBed.inject(SessionService).signIn({
      role: 'customer',
      name: 'S',
      accountId: 'sample-shopper',
    });
    const { element } = await render(PaymentsPage);
    expect(element.textContent).toContain('AAS-TEST');
    expect(element.textContent).not.toContain('OTHER');
  });
});
