import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { PopularityService } from './popularity.service';

describe('PopularityService', () => {
  it('counts only new orders that were not cancelled', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const events = [{ status: 'placed' as const, on: new Date().toISOString() }];
    const old = [{ status: 'placed' as const, on: '2020-01-01T10:00:00.000Z' }];
    orders.place(sampleOrder({ id: 'A', events }));
    orders.place(sampleOrder({ id: 'OLD', events: old }));
    const service = TestBed.inject(PopularityService);
    expect(service.boughtLately('blue-stone-ring')).toBe(0);
    orders.place(sampleOrder({ id: 'B', events }));
    expect(service.boughtLately('blue-stone-ring')).toBe(4);
    orders.cancel('B', '');
    expect(service.boughtLately('blue-stone-ring')).toBe(0);
  });
});
