import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { ProductCompareService } from '../../services/product-compare.service';
import { CompareBar } from './compare-bar';

describe('CompareBar', () => {
  it('shows only while something is chosen', async () => {
    localStorage.clear();
    const { fixture, element } = await render(CompareBar);
    expect(element.textContent).toBe('');
    TestBed.inject(ProductCompareService).add(SAMPLE_PRODUCTS[0]);
    await fixture.whenStable();
    expect(element.textContent).toContain('1 to compare');
    element.querySelector('button')!.click();
    await fixture.whenStable();
    expect(element.querySelector('div')).toBeNull();
  });
});
