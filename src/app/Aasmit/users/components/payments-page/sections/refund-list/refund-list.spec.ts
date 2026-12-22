import { render } from '@shared/testing/render';
import { RefundList } from './refund-list';

describe('RefundList', () => {
  it('asks for a UPI ID when it is missing', async () => {
    const refund = {
      orderId: 'A',
      customerId: 'c',
      customerName: 'C',
      reason: 'Product returned',
      amount: 650,
      destination: '',
      state: 'needs-account',
    };
    const { element } = await render(RefundList, { refunds: [refund] });
    expect(element.textContent).toContain('₹650');
    expect(element.textContent).toContain('Add your UPI ID below');
  });
});
