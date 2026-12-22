import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { RefundService } from '@users/services/refund.service';
import { CustomerRefundsPage } from './customer-refunds-page';

describe('CustomerRefundsPage', () => {
  it('records a refund', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const onlinePayment = { kind: 'upi', reference: 'T1', paidOn: '2026-12-23' } as const;
    orders.place(sampleOrder({ paymentMethod: 'online', onlinePayment }));
    orders.cancel('AAS-TEST', 'Changed my mind');
    const { fixture, element } = await render(CustomerRefundsPage);
    fill(element, 'app-reference-form input', 'REF1');
    clickText(element, 'Save as refunded');
    await fixture.whenStable();
    expect(TestBed.inject(RefundService).refunds()[0].state).toBe('paid');
    expect(element.textContent).toContain('REF1');
  });
});
