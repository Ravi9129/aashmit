import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickText, render } from '@shared/testing/render';
import { FilterPanel } from './filter-panel';

describe('FilterPanel', () => {
  const facet = (values: string[]) => ({
    key: 'color',
    label: 'Colour',
    values,
    options: ['Maroon', 'Navy'].map((value) => ({ value, label: value, count: 1 })),
  });

  it('keeps the choices in the address and clears them', async () => {
    const empty = { key: 'size', label: 'Size', values: [], options: [] };
    const { fixture, element } = await render(FilterPanel, { facets: [facet(['Navy']), empty] });
    expect(element.textContent).not.toContain('Size');
    element.querySelector<HTMLInputElement>('[value="Maroon"]')!.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?color=Navy,Maroon');
    clickText(element, 'Clear all');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/');
  });
});
