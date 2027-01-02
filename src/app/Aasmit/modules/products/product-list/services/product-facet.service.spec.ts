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

  it('counts what each choice leaves together with the other filters', () => {
    localStorage.clear();
    const service = TestBed.inject(ProductFacetService);
    const cheap = { ...SAMPLE_PRODUCTS[0], id: 'cheap', price: 400, compareAtPrice: 1000 };
    const costly = { ...SAMPLE_PRODUCTS[0], id: 'costly', price: 1800, compareAtPrice: undefined };
    const facets = service.facets(
      [cheap, costly],
      service.read(new Map([['price', '0-500']]) as never),
    );
    const counts = (key: string) =>
      facets.find((facet) => facet.key === key)?.options.map(({ count }) => count);
    expect(counts('price')).toEqual([1, 1]);
    expect(counts('brand')).toEqual([1]);
    expect(counts('discount')).toEqual([1, 1, 1]);
  });
});
