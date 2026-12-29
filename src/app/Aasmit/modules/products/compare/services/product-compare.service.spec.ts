import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductCompareService } from './product-compare.service';

describe('ProductCompareService', () => {
  it('takes four products of one department', () => {
    localStorage.clear();
    const service = TestBed.inject(ProductCompareService);
    const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;
    expect(service.add(SAMPLE_PRODUCTS[0])).toBeNull();
    expect(service.add(ring)).toContain('same department');
    SAMPLE_PRODUCTS.slice(1, 4).forEach((product) => service.add(product));
    expect(service.add(SAMPLE_PRODUCTS[4])).toContain('4');
    expect(service.products().length).toBe(4);
    service.clear();
    expect(service.add(ring)).toBeNull();
  });
});
