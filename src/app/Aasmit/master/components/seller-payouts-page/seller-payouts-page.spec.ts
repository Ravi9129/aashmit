import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { SellerPayoutsPage } from './seller-payouts-page';

describe('SellerPayoutsPage', () => {
  const open = (isVerified: boolean) => {
    fakeApi()
      .on('GET /master/payouts', {
        items: [
          {
            payoutId: 8,
            sellerId: 2,
            storeName: 'Meera Crafts',
            amount: 900,
            status: 'requested',
            statusReason: '',
            reference: '',
            holderName: 'Meera',
            accountNumber: '123456789012',
            ifsc: 'TEST0000001',
            requestedAt: '2026-12-24T10:00:00Z',
            orders: [{ orderNumber: '10000001', amount: 900 }],
          },
        ],
        total: 1,
      })
      .on('GET /master/payouts/sellers', {
        items: [
          {
            sellerId: 2,
            storeName: 'Meera Crafts',
            amounts: { onHold: 0, ready: 0, requested: 900, paid: 0 },
            bankAccount: {
              holderName: 'Meera',
              accountNumber: '123456789012',
              ifsc: 'TEST0000001',
              isVerified,
              changedAt: '2026-12-20T10:00:00Z',
            },
          },
        ],
        total: 1,
      })
      .on('POST /master/payouts/8/mark-paid')
      .on('POST /master/payouts/sellers/2/verify-bank-account');
    return render(SellerPayoutsPage);
  };

  it('saves the bank reference of a payout', async () => {
    const { fixture, element } = await open(true);
    expect(element.textContent).toContain('10000001');
    fill(element, 'app-reference-form input', 'UTR1');
    clickText(element, 'Save as paid');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/payouts/8/mark-paid')).toEqual([{ reference: 'UTR1' }]);
  });

  it('does not pay into an account that nobody checked', async () => {
    const { fixture, element } = await open(false);
    expect(element.querySelector('app-reference-form')).toBeNull();
    clickText(element, 'Mark as checked');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/payouts/sellers/2/verify-bank-account')).toEqual([
      { changedAt: '2026-12-20T10:00:00Z' },
    ]);
  });
});
