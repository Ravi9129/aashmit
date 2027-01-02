import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { ReturnInsightService } from './return-insight.service';

describe('ReturnInsightService', () => {
  it('counts returned pieces and ignores a refused return', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    deliver(orders);
    const returns = TestBed.inject(ReturnRequestService);
    const [line] = orders.orders()[0].lines;
    returns.request(orders.orders()[0], {
      lines: [{ ...line, quantity: 1 }],
      reason: 'Damaged or faulty',
      note: '',
      resolution: 'refund',
    });
    const service = TestBed.inject(ReturnInsightService);
    expect(service.insights('all')).toMatchObject([
      { delivered: 2, returned: 1, percent: 50, reason: 'Damaged or faulty' },
    ]);
    returns.setStatus(returns.requests()[0].id, 'rejected', 'No');
    expect(service.insights('all')).toEqual([]);
  });
});
