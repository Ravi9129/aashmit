import { clickText, render } from '@shared/testing/render';
import { FilterGroup } from './filter-group';

describe('FilterGroup', () => {
  const facet = (values: string[], names: string[]) => ({
    key: 'color',
    label: 'Colour',
    values,
    options: names.map((value) => ({ value, label: value, count: value === 'None' ? 0 : 2 })),
  });

  it('adds and removes values, and blocks a choice without products', async () => {
    const { fixture, element } = await render(FilterGroup, {
      facet: facet(['Navy'], ['Navy', 'Maroon', 'None']),
    });
    const sent: string[][] = [];
    fixture.componentInstance.changed.subscribe((values) => sent.push(values));
    element.querySelector<HTMLInputElement>('[value="Maroon"]')!.click();
    element.querySelector<HTMLInputElement>('[value="Navy"]')!.click();
    expect(sent).toEqual([['Navy', 'Maroon'], []]);
    expect(element.querySelector<HTMLInputElement>('[value="None"]')!.disabled).toBe(true);
  });

  it('starts long lists short', async () => {
    const names = Array.from({ length: 12 }, (_, index) => `Colour ${index}`);
    const { fixture, element } = await render(FilterGroup, { facet: facet(['Colour 11'], names) });
    expect(element.querySelectorAll('input').length).toBe(9);
    clickText(element, 'Show 3 more');
    await fixture.whenStable();
    expect(element.querySelectorAll('input').length).toBe(12);
  });
});
