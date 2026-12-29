import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { SellerPerformanceService } from './seller-performance.service';

describe('SellerPerformanceService', () => {
  it('counts late and cancelled orders, and gives advice', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(SellerPerformanceService);
    expect(service.of('aasmit')).toMatchObject({ orders: 0, late: 0 });
    orders.place(sampleOrder({ events: [{ status: 'placed', on: '2026-01-01T00:00:00Z' }] }));
    const now = new Date().toISOString();
    orders.place(sampleOrder({ id: 'B', events: [{ status: 'placed', on: now }] }));
    orders.cancel('B', 'Out of stock');
    const performance = service.of('aasmit');
    expect(performance).toMatchObject({ orders: 2, late: 50, cancelled: 50, returned: 0 });
    expect(service.advice(performance).length).toBeGreaterThanOrEqual(2);
    expect(
      service.advice({ orders: 9, late: 0, cancelled: 0, returned: 0, rating: 4, reviews: 3 }),
    ).toEqual([]);
  });
});
