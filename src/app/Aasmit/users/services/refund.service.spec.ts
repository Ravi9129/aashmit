import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { RefundService } from './refund.service';

describe('RefundService', () => {
  let orders: OrderService;
  let service: RefundService;

  beforeEach(() => {
    localStorage.clear();
    orders = TestBed.inject(OrderService);
    service = TestBed.inject(RefundService);
  });

  it('refunds a cancelled online order the way it was paid', () => {
    const onlinePayment = { kind: 'card', reference: 'T1', paidOn: '2026-12-23' } as const;
    orders.place(sampleOrder({ paymentMethod: 'online', onlinePayment }));
    expect(service.refunds()).toEqual([]);
    orders.cancel('AAS-TEST', 'Changed my mind');
    expect(service.refunds()[0]).toMatchObject({ amount: 1300, state: 'due' });
    service.markPaid('AAS-TEST', 'REF1');
    expect(service.refunds()[0]).toMatchObject({ state: 'paid', payment: { reference: 'REF1' } });
  });

  it('refunds nothing for a cancelled cash order', () => {
    orders.place(sampleOrder());
    orders.cancel('AAS-TEST', 'Changed my mind');
    expect(service.refunds()).toEqual([]);
  });

  it('needs a UPI ID for a returned cash order', () => {
    orders.place(sampleOrder());
    deliver(orders);
    const returns = TestBed.inject(ReturnRequestService);
    returns.request(orders.orderById('AAS-TEST')!, {
      lines: [{ ...sampleOrder().lines[0], quantity: 2 }],
      reason: 'Damaged or faulty',
      note: '',
      resolution: 'refund',
    });
    const { id } = returns.requests()[0];
    for (const status of ['approved', 'picked-up', 'completed'] as const) {
      returns.setStatus(id, status);
    }
    expect(service.refunds()[0].state).toBe('needs-account');
    service.markPaid('AAS-TEST', 'TOO EARLY');
    service.saveAccount('sample-shopper', 'test@upi');
    expect(service.refunds()[0]).toMatchObject({ state: 'due', destination: 'UPI test@upi' });
  });
});
