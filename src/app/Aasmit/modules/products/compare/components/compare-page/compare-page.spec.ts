import { fakeApi } from '@shared/testing/fake-api';
import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS, sampleCard } from '@modules/products/catalog/testing/sample-catalog';
import { clickText, fill, render } from '@shared/testing/render';
import { ProductCompareService } from '../../services/product-compare.service';
import { ComparePage } from './compare-page';

describe('ComparePage', () => {
  it('shows products side by side, adds one and removes one', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/products/zip-travel-hoodie/related', [sampleCard(SAMPLE_PRODUCTS[1])]);
    const { fixture, element } = await render(ComparePage);
    expect(element.textContent).toContain('Nothing to compare yet');
    TestBed.inject(ProductCompareService).add(SAMPLE_PRODUCTS[0]);
    await vi.waitFor(() => expect(element.querySelectorAll('select option').length).toBe(2));
    fill(element, 'select', SAMPLE_PRODUCTS[1].id);
    await vi.waitFor(() => expect(element.querySelectorAll('thead th').length).toBe(2));
    expect(element.querySelector('tbody')?.textContent).toContain('Sizes');
    clickText(element, 'Remove');
    await fixture.whenStable();
    expect(element.querySelectorAll('thead th').length).toBe(1);
  });
});
