import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { CashOnDeliveryPage } from './cash-on-delivery-page';

describe('CashOnDeliveryPage', () => {
  const courier = { courierId: 1, courierName: 'Fast', orderCount: 2, amount: 2600 };
  const amounts = {
    toCollect: 0,
    withCouriers: 2600,
    sent: 0,
    received: 0,
    couriers: [courier],
  };

  it('sends the amount the page showed', async () => {
    fakeApi()
      .on('GET /logistic/cash-deposits/amounts', amounts)
      .on('GET /logistic/cash-deposits', { items: [], total: 0 })
      .on('POST /logistic/cash-deposits', refuse(409, 'The amount has changed.'));
    const { fixture, element } = await render(CashOnDeliveryPage);
    fill(element, 'app-reference-form input', 'SLIP1');
    element.querySelector<HTMLButtonElement>('app-reference-form button')!.click();
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /logistic/cash-deposits')).toEqual([
      { courierId: 1, expectedAmount: 2600, reference: 'SLIP1' },
    ]);
    expect(element.textContent).toContain('The amount has changed.');
  });
});
