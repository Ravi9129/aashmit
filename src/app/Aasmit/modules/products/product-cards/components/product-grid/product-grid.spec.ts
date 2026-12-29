import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductGrid } from './product-grid';

describe('ProductGrid', () => {
  it('renders one card per product', async () => {
    const fixture = TestBed.createComponent(ProductGrid);
    fixture.componentRef.setInput('products', SAMPLE_PRODUCTS.slice(0, 3));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-product-card').length).toBe(3);
  });
});
