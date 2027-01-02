import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { sampleCompany } from '../../testing/sample-company';
import { SellerPaymentsPage } from './seller-payments-page';

describe('SellerPaymentsPage', () => {
  beforeEach(() => {
    signInAs({ role: 'seller' });
    fakeApi()
      .on('GET /seller/company', sampleCompany())
      .on('GET /seller/earnings/amounts', { onHold: 100, ready: 900, requested: 0, paid: 50 })
      .on('GET /seller/earnings', { items: [], total: 0 })
      .on('GET /seller/payouts', { items: [], total: 0 })
      .on('GET /seller/bank-account', {
        holderName: 'Meera',
        numberEnding: '9012',
        ifsc: 'TEST0000001',
        isVerified: true,
      });
  });

  it('asks for the money that is ready', async () => {
    fakeApi().on('POST /seller/payouts', {});
    const { fixture, element } = await render(SellerPaymentsPage);
    expect(element.textContent).toContain('ends in 9012');
    clickText(element, 'Ask for payment');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /seller/payouts').length).toBe(1);
  });

  it('shows why the API refused', async () => {
    fakeApi().on('POST /seller/payouts', refuse(409, 'Your bank account is not checked yet.'));
    const { fixture, element } = await render(SellerPaymentsPage);
    clickText(element, 'Ask for payment');
    await fixture.whenStable();
    expect(element.textContent).toContain('Your bank account is not checked yet.');
  });
});
