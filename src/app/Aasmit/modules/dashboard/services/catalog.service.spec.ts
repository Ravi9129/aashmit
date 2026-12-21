import { TestBed } from '@angular/core/testing';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  let service: CatalogService;

  beforeEach(() => (service = TestBed.inject(CatalogService)));

  it('joins clothing and jewellery with unique ids', () => {
    const departments = new Set(service.products().map((product) => product.department));
    expect([...departments]).toEqual(['clothing', 'jewellery']);
    const ids = service.products().map((product) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the requested order and skips unknown ids', () => {
    const products = service.productsByIds(['blue-stone-ring', 'gone', 'heavyweight-tee']);
    expect(products.map((product) => product.id)).toEqual(['blue-stone-ring', 'heavyweight-tee']);
  });

  it('lists the biggest discounts first', () => {
    const ids = service.topDeals(2).map((product) => product.id);
    expect(ids).toEqual(['zip-travel-hoodie', 'heavyweight-tee']);
  });
});
