import { render } from '@shared/testing/render';
import { ToggleField } from './toggle-field';

describe('ToggleField', () => {
  it('gives the new value', async () => {
    const { fixture, element } = await render(ToggleField, { label: 'Sellers', checked: false });
    const values: boolean[] = [];
    fixture.componentInstance.changed.subscribe((value) => values.push(value));
    element.querySelector('input')!.click();
    expect(values).toEqual([true]);
  });
});
