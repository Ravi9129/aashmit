import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickText, render } from '@shared/testing/render';
import { ProductFacets } from './product-facets';

describe('ProductFacets', () => {
  const facet = (values: string[]) => ({
    key: 'color',
    label: 'Colour',
    values,
    options: ['Maroon', 'Navy'].map((value) => ({ value, label: value })),
  });

  it('writes the choices in the address, removes one and clears all', async () => {
    const { fixture, element } = await render(ProductFacets, { facets: [facet(['Navy'])] });
    const url = () => TestBed.inject(Router).url;
    clickText(element, 'Colour');
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('[value="Maroon"]')!.click();
    await fixture.whenStable();
    expect(url()).toBe('/?color=Navy,Maroon');

    fixture.componentRef.setInput('facets', [facet(['Navy', 'Maroon'])]);
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('[aria-label="Remove filter Navy"]')!.click();
    await fixture.whenStable();
    expect(url()).toBe('/?color=Maroon');
    clickText(element, 'Clear filters');
    await fixture.whenStable();
    expect(url()).toBe('/');
  });
});
