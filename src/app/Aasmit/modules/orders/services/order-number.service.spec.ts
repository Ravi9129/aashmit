import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { sampleOrder } from '../testing/sample-order';
import { OrderNumberService } from './order-number.service';
import { OrderService } from './order.service';

describe('OrderNumberService', () => {
  const item = (id: string, quantity = 1) => {
    const product = SAMPLE_PRODUCTS.find((other) => other.id === id)!;
    return { product, variant: product.variants[0], quantity };
  };

  it('starts with eight digits and counts on, whatever the letter', () => {
    localStorage.clear();
    const service = TestBed.inject(OrderNumberService);
    const orders = TestBed.inject(OrderService);
    expect(service.next()).toBe(10_000_001);
    orders.place(sampleOrder({ id: 'AA-C-10000041' }));
    orders.place(sampleOrder({ id: 'AAS-OLD-99999999' }));
    expect(service.next()).toBe(10_000_042);
  });

  it('uses the category with the highest amount', () => {
    const service = TestBed.inject(OrderNumberService);
    const ring = item('blue-stone-ring');
    expect(service.orderId(10_000_001, [ring])).toBe('AA-J-10000001');
    expect(service.orderId(10_000_002, [ring, item('zip-travel-hoodie')])).toBe('AA-C-10000002');
  });
});
