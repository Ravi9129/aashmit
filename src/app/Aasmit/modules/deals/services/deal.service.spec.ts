import { TestBed } from '@angular/core/testing';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { DealService } from './deal.service';

describe('DealService', () => {
  const product = SAMPLE_PRODUCTS[0];
  const inOneHour = () => new Date(Date.now() + 3_600_000).toISOString();

  beforeEach(() => localStorage.clear());
  afterEach(() => vi.useRealTimers());

  it('refuses a higher price and an end in the past', () => {
    const deals = TestBed.inject(DealService);
    expect(deals.start(product, product.price, inOneHour())).toContain('below');
    expect(deals.start(product, 100, '2020-01-01T10:00')).toContain('future');
    expect(deals.start(product, 100, '')).toContain('future');
    expect(deals.deals()).toEqual([]);
  });

  it('changes the store price until the deal ends', () => {
    vi.useFakeTimers();
    const deals = TestBed.inject(DealService);
    const catalog = TestBed.inject(CatalogService);
    const price = () => catalog.productById(product.id)?.price;
    expect(deals.start(product, 999, inOneHour())).toBeNull();
    TestBed.tick();
    expect(price()).toBe(999);
    vi.advanceTimersByTime(3_600_001);
    expect(price()).toBe(product.price);
  });

  it('can be stopped early', () => {
    const deals = TestBed.inject(DealService);
    deals.start(product, 999, inOneHour());
    deals.stop(product.id);
    expect(TestBed.inject(CatalogService).productById(product.id)?.dealEndsOn).toBeUndefined();
  });
});
