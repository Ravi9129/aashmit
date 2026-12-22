import { sampleOrder } from '../testing/sample-order';
import { paymentText } from './payment-text';

describe('paymentText', () => {
  it('says how the order was paid', () => {
    expect(paymentText(sampleOrder())).toBe('Cash on delivery');
    expect(paymentText(sampleOrder({ status: 'delivered' }))).toBe('Paid on delivery in cash');
    const onlinePayment = { kind: 'upi', reference: 'T1', paidOn: '2026-12-23' } as const;
    expect(paymentText(sampleOrder({ onlinePayment }))).toBe('Paid online by UPI');
  });
});
