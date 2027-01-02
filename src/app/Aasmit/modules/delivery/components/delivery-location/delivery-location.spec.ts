import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { DeliveryLocation } from './delivery-location';

describe('DeliveryLocation', () => {
  it('keeps the window open until the PIN code works', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/delivery-check', {
      pinCode: '411001',
      isDelivered: true,
      arrivesOn: '2027-01-08',
    });
    stubDialog();
    const { fixture, element } = await render(DeliveryLocation);
    clickText(element, 'Set PIN code');
    fill(element, 'input', '12');
    clickText(element, 'Save');
    await fixture.whenStable();
    expect(element.querySelector('[role=alert]')?.textContent).toContain('6 digits');
    expect(element.querySelector('dialog[open]')).not.toBeNull();
    fill(element, 'input', '411001');
    clickText(element, 'Save');
    await fixture.whenStable();
    expect(element.querySelector('dialog[open]')).toBeNull();
    expect(element.querySelector('.place')?.textContent).toContain('Deliver to 411001');
  });
});
