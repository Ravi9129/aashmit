import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickText, fill, render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '../../testing/sample-catalog';
import { ProductFacets } from './product-facets';

describe('ProductFacets', () => {
  it('writes the choice in the address and clears it', async () => {
    localStorage.clear();
    const { fixture, element } = await render(ProductFacets, {
      products: SAMPLE_PRODUCTS,
      selected: {},
    });
    fill(element, '[aria-label="Colour"]', 'Maroon');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?color=Maroon');

    fixture.componentRef.setInput('selected', { color: 'Maroon' });
    await fixture.whenStable();
    clickText(element, 'Clear filters');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/');
  });
});
