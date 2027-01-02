import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { OnlinePayment } from '@modules/orders/models/order.model';
import { TestPaymentDialog } from './test-payment-dialog';

describe('TestPaymentDialog', () => {
  it('gives the chosen kind and a test reference', async () => {
    stubDialog();
    const { fixture, element } = await render(TestPaymentDialog, { amount: 500, open: true });
    const paid: OnlinePayment[] = [];
    fixture.componentInstance.paid.subscribe((payment) => paid.push(payment));
    element.querySelectorAll('input')[1].dispatchEvent(new Event('change'));
    clickText(element, 'Payment works');
    expect(paid[0].kind).toBe('card');
    expect(paid[0].reference).toContain('TEST');
  });
});
