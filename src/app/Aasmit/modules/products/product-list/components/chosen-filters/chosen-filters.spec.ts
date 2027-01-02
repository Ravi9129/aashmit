import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { render } from '@shared/testing/render';
import { ChosenFilters } from './chosen-filters';

describe('ChosenFilters', () => {
  const facet = (values: string[]) => ({
    key: 'color',
    label: 'Colour',
    values,
    options: ['Maroon', 'Navy'].map((value) => ({ value, label: value, count: 1 })),
  });

  it('removes one filter', async () => {
    const { fixture, element } = await render(ChosenFilters, {
      facets: [facet(['Navy', 'Maroon'])],
    });
    expect(element.textContent).toContain('Colour: Navy');
    element.querySelector<HTMLButtonElement>('[aria-label="Remove filter Colour: Navy"]')!.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?color=Maroon');
  });
});
