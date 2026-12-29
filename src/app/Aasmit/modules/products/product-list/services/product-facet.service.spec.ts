import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductFacetService } from './product-facet.service';

describe('ProductFacetService', () => {
  it('reads several values and leaves out empty price groups', () => {
    localStorage.clear();
    const service = TestBed.inject(ProductFacetService);
    const values = service.read(
      new Map([
        ['size', 'M,L'],
        ['price', '501-1000,nonsense'],
      ]) as never,
    );
    expect(service.toFilter(values)).toMatchObject({
      sizes: ['M', 'L'],
      priceRanges: [{ from: 501, to: 1000 }],
      inStockOnly: false,
    });
    const price = service
      .facets([{ ...SAMPLE_PRODUCTS[0], price: 700 }], values)
      .find(({ key }) => key === 'price');
    expect(price?.options.map(({ value }) => value)).toEqual(['501-1000']);
  });
});
