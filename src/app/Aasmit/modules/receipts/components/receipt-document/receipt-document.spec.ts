import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { RefundService } from '@users/services/refund.service';
import { ReceiptDocument } from './receipt-document';

describe('ReceiptDocument', () => {
  it('shows what is still to pay, or the payment number', async () => {
    const { fixture, element } = await render(ReceiptDocument, {
      order: sampleOrder({ id: 'AA-J-10000003' }),
    });
    expect(element.textContent).toContain('RC-J-10000003');
    expect(element.textContent).toContain('To pay on delivery');
    expect(element.textContent).toContain('Rupees one thousand three hundred only');
    const onlinePayment = { kind: 'upi', reference: 'pay_1', paidOn: '2027-01-02' } as const;
    fixture.componentRef.setInput('order', sampleOrder({ paymentMethod: 'online', onlinePayment }));
    await fixture.whenStable();
    expect(element.querySelector('app-status-badge')?.textContent).toContain('Paid');
    expect(element.textContent).toContain('pay_1');
  });

  it('shows the money that was sent back', async () => {
    localStorage.clear();
    const order = sampleOrder({
      onlinePayment: { kind: 'upi', reference: 'pay_1', paidOn: '2027-01-02' },
    });
    const orders = TestBed.inject(OrderService);
    orders.place(order);
    orders.cancel(order.id, 'Test');
    TestBed.inject(RefundService).markPaid(order.id, 'REF-9');
    const { element } = await render(ReceiptDocument, { order });
    expect(element.textContent).toContain('Refunded ₹1,300');
    expect(element.textContent).toContain('REF-9');
  });

  it('prints with the receipt number as the file name', async () => {
    const { element } = await render(ReceiptDocument, { order: sampleOrder({ id: 'AA-J-1' }) });
    const before = document.title;
    let title = '';
    window.print = () => (title = document.title);
    clickText(element, 'Print');
    expect(title).toBe('Receipt RC-J-1');
    expect(document.title).toBe(before);
  });
});
