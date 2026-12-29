import { clickText, render } from '@shared/testing/render';
import { FacetMenu } from './facet-menu';

describe('FacetMenu', () => {
  it('adds and removes values, and closes with a click outside', async () => {
    const { fixture, element } = await render(FacetMenu, {
      facet: {
        key: 'size',
        label: 'Size',
        values: ['M'],
        options: ['M', 'L'].map((value) => ({ value, label: value })),
      },
    });
    const sent: string[][] = [];
    fixture.componentInstance.changed.subscribe((values) => sent.push(values));
    clickText(element, 'Size');
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('[value="L"]')!.click();
    element.querySelector<HTMLInputElement>('[value="M"]')!.click();
    expect(sent).toEqual([['M', 'L'], []]);
    document.body.click();
    await fixture.whenStable();
    expect(element.querySelector('input')).toBeNull();
  });
});
