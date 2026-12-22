import { render } from '@shared/testing/render';
import { QuantityPicker } from './quantity-picker';

describe('QuantityPicker', () => {
  it('gives the next quantity', async () => {
    const { fixture, element } = await render(QuantityPicker, {
      quantity: 2,
      canAddMore: true,
      name: 'Ring',
    });
    const values: number[] = [];
    fixture.componentInstance.changed.subscribe((value) => values.push(value));
    element.querySelectorAll('button').forEach((button) => button.click());
    expect(values).toEqual([1, 3]);
  });
});
