import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { PromotionService } from './promotion.service';

describe('PromotionService', () => {
  it('puts at most two promoted products first', () => {
    localStorage.clear();
    const service = TestBed.inject(PromotionService);
    const products = SAMPLE_PRODUCTS.slice(0, 5);
    products.slice(2).forEach((product) => service.request({ ...product, sellerId: 'aasmit' }));
    const ids = service.putFirst(products).map(({ id }) => id);
    expect(ids).toEqual([2, 3, 0, 1, 4].map((index) => products[index].id));
  });

  it('waits for approval for another seller', () => {
    localStorage.clear();
    const service = TestBed.inject(PromotionService);
    service.request({ ...SAMPLE_PRODUCTS[0], sellerId: 'other' });
    expect(service.isActive(SAMPLE_PRODUCTS[0].id)).toBe(false);
    service.approve(SAMPLE_PRODUCTS[0].id);
    expect(service.isActive(SAMPLE_PRODUCTS[0].id)).toBe(true);
  });
});
