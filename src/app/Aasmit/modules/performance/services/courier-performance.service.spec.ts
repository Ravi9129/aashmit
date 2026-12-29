import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { CourierPerformanceService } from './courier-performance.service';

describe('CourierPerformanceService', () => {
  it('compares the delivery with the promised day', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ expectedBy: '2026-01-02T00:00:00Z' }));
    orders.place(sampleOrder({ id: 'B', expectedBy: '2999-01-02T00:00:00Z' }));
    deliver(orders);
    deliver(orders, 'B');
    expect(TestBed.inject(CourierPerformanceService).couriers()).toEqual([
      {
        name: 'Test Courier',
        parcels: 2,
        delivered: 2,
        onTheWay: 0,
        failedTries: 0,
        onTime: 50,
      },
    ]);
  });
});
