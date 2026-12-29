import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { SavedProducts } from './saved-products';

describe('SavedProducts', () => {
  it('shows saved products or a hint', async () => {
    localStorage.clear();
    const fixture = TestBed.createComponent(SavedProducts);
    fixture.componentRef.setInput('products', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Nothing saved yet');
    fixture.componentRef.setInput('products', SAMPLE_PRODUCTS.slice(0, 2));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(2);
  });
});
