import { TestBed } from '@angular/core/testing';
import { addDays } from '@shared/utils/dates';
import { deliver, sampleOrder } from '../testing/sample-order';
import { OrderService } from './order.service';
import { ReturnRequestService } from './return-request.service';

describe('ReturnRequestService', () => {
  const details = {
    lines: [
      {
        productId: 'blue-stone-ring',
        variantId: 'silver-and-blue',
        name: 'Blue Stone Ring',
        color: 'Silver and blue',
        quantity: 1,
      },
    ],
    reason: 'Damaged or faulty',
    note: '',
    resolution: 'refund',
  } as const;
  let orders: OrderService;
  let service: ReturnRequestService;

  beforeEach(() => {
    localStorage.clear();
    orders = TestBed.inject(OrderService);
    service = TestBed.inject(ReturnRequestService);
    orders.place(sampleOrder());
  });

  const request = () =>
    service.request(orders.orderById('AAS-TEST')!, { ...details, lines: [...details.lines] });

  it('accepts one return, after delivery and inside the window', () => {
    request();
    expect(service.requests()).toEqual([]);
    deliver(orders);
    const order = orders.orderById('AAS-TEST')!;
    expect(service.canRequest(order, addDays(new Date().toISOString(), 8))).toBe(false);
    request();
    request();
    expect(service.requests().length).toBe(1);
    expect(service.requests()[0].refundAmount).toBe(650);
  });

  it('follows the steps', () => {
    deliver(orders);
    request();
    const { id } = service.requests()[0];
    service.setStatus(id, 'completed');
    expect(service.requests()[0].status).toBe('requested');
    service.setStatus(id, 'approved');
    service.setStatus(id, 'picked-up');
    service.setStatus(id, 'completed');
    expect(service.requests()[0].status).toBe('completed');
  });
});
