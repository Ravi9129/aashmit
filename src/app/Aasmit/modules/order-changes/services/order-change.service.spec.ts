import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { OrderChangeService } from './order-change.service';

describe('OrderChangeService', () => {
  it('changes the address only before the order is packed', () => {
    localStorage.clear();
    const service = TestBed.inject(OrderChangeService);
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    const address = { ...sampleOrder().address, line1: '2 New Road' };
    expect(service.change('AAS-TEST', { ...address, pinCode: '12' }, '')).toContain('6 digits');
    expect(service.change('AAS-TEST', address, ' Ring twice ')).toBeNull();
    expect(orders.orderById('AAS-TEST')).toMatchObject({ address, deliveryNote: 'Ring twice' });
    orders.advance('AAS-TEST', 'confirmed');
    orders.advance('AAS-TEST', 'packed');
    expect(service.change('AAS-TEST', address, '')).toContain('already packed');
  });
});
