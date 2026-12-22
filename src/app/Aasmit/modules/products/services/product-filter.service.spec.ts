import { TestBed } from '@angular/core/testing';
import { ProductFilter } from '../models/product-filter.model';
import { SAMPLE_PRODUCTS } from '../testing/sample-catalog';
import { ProductFilterService } from './product-filter.service';

describe('ProductFilterService', () => {
  const find = (filter: ProductFilter) =>
    TestBed.inject(ProductFilterService).apply(SAMPLE_PRODUCTS, filter);

  it('matches every search word, ignoring case', () => {
    expect(find({ query: ' BLUE  ring ' }).map((p) => p.id)).toEqual(['blue-stone-ring']);
    expect(find({ query: 'blue hoodie' })).toEqual([]);
  });

  it('combines category and search', () => {
    expect(find({ categorySlug: 'hoodies' }).length).toBe(2);
    expect(find({ categorySlug: 'hoodies', query: 'fleece' }).length).toBe(1);
  });

  it('needs colour and size in the same variant', () => {
    expect(find({ color: 'Maroon', size: 'M' }).map((p) => p.id)).toEqual([
      'zip-travel-hoodie',
      'heavyweight-tee',
    ]);
    expect(find({ color: 'Maroon', size: '30' })).toEqual([]);
    expect(find({ priceUpTo: 699 }).every((p) => p.price <= 699)).toBe(true);
  });

  it('sorts by price both ways without changing the source list', () => {
    const before = [...SAMPLE_PRODUCTS];
    const low = find({ sort: 'price-low' }).map((p) => p.price);
    expect(low).toEqual([...low].sort((a, b) => a - b));
    expect(find({ sort: 'price-high' })[0].price).toBe(low.at(-1));
    expect(SAMPLE_PRODUCTS).toEqual(before);
  });
});
