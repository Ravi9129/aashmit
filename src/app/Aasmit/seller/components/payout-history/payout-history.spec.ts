import { render } from '@shared/testing/render';
import { PayoutHistory } from './payout-history';

describe('PayoutHistory', () => {
  it('shows the bank reference', async () => {
    const payout = {
      payoutId: 1,
      orders: [{ orderNumber: '10000001', amount: 1238 }],
      amount: 1238,
      status: 'paid',
      statusReason: '',
      numberEnding: '0001',
      requestedAt: '2026-12-23T10:00:00Z',
      paidAt: '2026-12-24T10:00:00Z',
      reference: 'UTR1',
    };
    const { element } = await render(PayoutHistory, { payouts: [payout] });
    expect(element.textContent).toContain('UTR1');
    expect(element.textContent).toContain('Paid');
  });
});
