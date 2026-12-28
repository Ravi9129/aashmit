import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { OrderLookupService } from './order-lookup.service';

describe('OrderLookupService', () => {
  it('needs the right number and the right phone', () => {
    localStorage.clear();
    const order = sampleOrder();
    TestBed.inject(OrderService).place(order);
    const service = TestBed.inject(OrderLookupService);
    expect(service.find(order.id.toLowerCase(), `+91 ${order.address.phone}`)?.id).toBe(order.id);
    expect(service.find(order.id, '9999999999')).toBeUndefined();
    expect(service.find('AAS-OTHER', order.address.phone)).toBeUndefined();
  });
});
