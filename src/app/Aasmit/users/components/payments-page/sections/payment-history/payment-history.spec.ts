import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { PaymentHistory } from './payment-history';

describe('PaymentHistory', () => {
  it('shows the amount and how it is paid', async () => {
    const { element } = await render(PaymentHistory, { orders: [sampleOrder()] });
    expect(element.textContent).toContain('₹1,300');
    expect(element.textContent).toContain('Cash on delivery');
  });
});
