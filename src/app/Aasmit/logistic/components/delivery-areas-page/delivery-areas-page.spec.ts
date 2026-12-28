import { clickText, render } from '@shared/testing/render';
import { DeliveryAreasPage } from './delivery-areas-page';

describe('DeliveryAreasPage', () => {
  it('adds an area with its days', async () => {
    localStorage.clear();
    const { fixture, element } = await render(DeliveryAreasPage);
    const [name, prefix, days] = element.querySelectorAll<HTMLInputElement>('form input');
    [name, prefix, days].forEach((field, index) => {
      field.value = ['Nashik', '422', '2'][index];
      field.dispatchEvent(new Event('input'));
    });
    clickText(element, 'Save area');
    await fixture.whenStable();
    expect(element.textContent).toContain('PIN codes starting with 422, 2 days after packing');
  });
});
