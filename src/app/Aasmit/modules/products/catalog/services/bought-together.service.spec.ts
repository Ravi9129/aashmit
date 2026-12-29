import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { BoughtTogetherService } from './bought-together.service';

describe('BoughtTogetherService', () => {
  it('starts with other categories, and real orders come first', () => {
    localStorage.clear();
    const service = TestBed.inject(BoughtTogetherService);
    const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;
    expect(new Set(service.productsFor(ring).map(({ categorySlug }) => categorySlug)).size).toBe(3);
    const order = sampleOrder();
    const lines = [...order.lines, { ...order.lines[0], productId: 'stretch-travel-chinos' }];
    TestBed.inject(OrderService).place({ ...order, lines });
    expect(service.productsFor(ring)[0].id).toBe('stretch-travel-chinos');
  });
});
