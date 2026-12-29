import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { PackingService } from './packing.service';

describe('PackingService', () => {
  let packing: PackingService;
  let orders: OrderService;

  beforeEach(() => {
    localStorage.clear();
    packing = TestBed.inject(PackingService);
    orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    orders.place(sampleOrder({ id: 'AAS-2', sellerId: 'aasmit' }));
  });

  it('moves many orders at once and counts the pieces together', () => {
    packing.move(['AAS-TEST', 'AAS-2'], 'packed');
    expect(packing.orders('aasmit', 'packed')).toEqual([]);
    packing.move(['AAS-TEST', 'AAS-2'], 'confirmed');
    const confirmed = packing.orders('aasmit', 'confirmed');
    expect(packing.pickItems(confirmed)).toMatchObject([{ quantity: 4 }]);
    packing.move(['AAS-2'], 'packed');
    expect(packing.orders('aasmit', 'packed').map(({ id }) => id)).toEqual(['AAS-2']);
  });

  it('knows which orders are late', () => {
    const order = sampleOrder();
    expect(packing.isLate(order, new Date('2026-12-24T10:00:00Z'))).toBe(false);
    expect(packing.isLate(order, new Date('2026-12-26T10:00:00Z'))).toBe(true);
    expect(packing.isLate({ ...order, status: 'cancelled' })).toBe(false);
    const packed = { status: 'packed' as const, on: '2026-12-24T10:00:00Z' };
    expect(packing.isLate({ ...order, events: [...order.events, packed] })).toBe(false);
  });
});
