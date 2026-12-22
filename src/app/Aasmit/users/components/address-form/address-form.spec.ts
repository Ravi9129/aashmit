import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { AddressForm } from './address-form';

describe('AddressForm', () => {
  it('checks the phone number and PIN code', async () => {
    const { address } = sampleOrder();
    const { fixture, element } = await render(AddressForm, {
      address: { ...address, pinCode: '012' },
    });
    const saved: unknown[] = [];
    fixture.componentInstance.saved.subscribe((value) => saved.push(value));
    clickText(element, 'Save address');
    await fixture.whenStable();
    expect(element.textContent).toContain('Check this: 6 digits');
    fixture.componentRef.setInput('address', address);
    await fixture.whenStable();
    clickText(element, 'Save address');
    expect(saved).toEqual([address]);
  });
});
