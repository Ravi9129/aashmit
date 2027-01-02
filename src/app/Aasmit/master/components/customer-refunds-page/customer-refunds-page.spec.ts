import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { CustomerRefundsPage } from './customer-refunds-page';

describe('CustomerRefundsPage', () => {
  const refund = {
    refundId: 1,
    customerName: 'Test Shopper',
    orderNumber: '10000001',
    reason: 'order-cancelled',
    amount: 1300,
    status: 'due',
    isOnline: true,
    needsAccount: false,
    destination: 'Same UPI',
    reference: '',
    problem: '',
  };

  it('sends online refunds, and saves the reference of the others', async () => {
    const byHand = { ...refund, refundId: 2, isOnline: false, destination: 'UPI a@test' };
    const waiting = { ...byHand, refundId: 3, needsAccount: true, destination: '' };
    fakeApi()
      .on('GET /master/refunds', { items: [refund, byHand, waiting], total: 3 })
      .on('POST /master/refunds/1/send', refund)
      .on('POST /master/refunds/2/mark-paid', refund);
    const { fixture, element } = await render(CustomerRefundsPage);
    expect(element.querySelectorAll('app-reference-form').length).toBe(1);
    clickText(element, 'Send refund');
    await fixture.whenStable();
    fill(element, 'app-reference-form input', 'REF1');
    clickText(element, 'Save as refunded');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/refunds/1/send').length).toBe(1);
    expect(fakeApi().bodies('POST /master/refunds/2/mark-paid')).toEqual([{ reference: 'REF1' }]);
  });
});
