import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { DeliveryCheck } from './delivery-check';

describe('DeliveryCheck', () => {
  it('shows a date, or why it cannot be delivered', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/delivery-check', {
      pinCode: '411001',
      isDelivered: true,
      arrivesOn: '2027-01-08',
    });
    const { fixture, element } = await render(DeliveryCheck);
    const check = async (pinCode: string) => {
      fill(element, 'input', pinCode);
      clickText(element, 'Check');
      await fixture.whenStable();
      return element.querySelector('[role="status"]')!.textContent;
    };
    expect(await check('12')).toContain('6 digits');
    expect(await check('411001')).toContain('Arrives by');
  });
});
