import { render } from '@shared/testing/render';
import { PayoutHistory } from './payout-history';

describe('PayoutHistory', () => {
  it('shows the bank reference', async () => {
    const payout = {
      id: 'PAY-1',
      sellerId: 's',
      orderIds: ['A'],
      amount: 1238,
      status: 'paid',
      requestedOn: '2026-12-23',
      reference: 'UTR1',
    };
    const { element } = await render(PayoutHistory, { payouts: [payout] });
    expect(element.textContent).toContain('UTR1');
    expect(element.textContent).toContain('Paid');
  });
});
