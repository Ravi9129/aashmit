import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { RecentlyViewedService } from './recently-viewed.service';

describe('RecentlyViewedService', () => {
  afterEach(() => vi.useRealTimers());

  it('puts the last product first and keeps a limited number', () => {
    localStorage.clear();
    vi.useFakeTimers();
    const service = TestBed.inject(RecentlyViewedService);
    for (const { id } of [...SAMPLE_PRODUCTS, SAMPLE_PRODUCTS[5]]) {
      vi.advanceTimersByTime(1000);
      service.add(id);
    }
    expect(service.products()[0].id).toBe(SAMPLE_PRODUCTS[5].id);
    expect(service.products().length).toBe(12);
  });
});
