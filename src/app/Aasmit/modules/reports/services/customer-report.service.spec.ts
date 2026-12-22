import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { CustomerReportService } from './customer-report.service';

describe('CustomerReportService', () => {
  it('counts each shopper once', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ id: 'A' }));
    orders.place(sampleOrder({ id: 'B' }));
    orders.cancel('B', 'Changed my mind');
    const customers = TestBed.inject(CustomerReportService).customers();
    expect(customers.length).toBe(1);
    expect(customers[0]).toMatchObject({ orders: 2, cancelled: 1, spent: 1300 });
  });
});
