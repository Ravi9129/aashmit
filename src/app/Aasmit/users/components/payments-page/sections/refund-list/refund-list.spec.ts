import { render } from '@shared/testing/render';
import { RefundList } from './refund-list';

describe('RefundList', () => {
  it('asks for a UPI ID when it is missing', async () => {
    const refund = {
      refundId: 1,
      orderNumber: '10000001',
      reason: 'product-returned',
      amount: 650,
      status: 'due',
      needsAccount: true,
      destination: '',
      reference: '',
      paidAt: null,
    };
    const { element } = await render(RefundList, { refunds: [refund] });
    expect(element.textContent).toContain('₹650');
    expect(element.textContent).toContain('Add your UPI ID below');
  });
});
