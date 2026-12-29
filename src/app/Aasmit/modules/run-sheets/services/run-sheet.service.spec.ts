import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { RunSheetService } from './run-sheet.service';

describe('RunSheetService', () => {
  it('groups by courier, adds up the cash and starts the tour', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(RunSheetService);
    const shipment = { courierName: 'Ravi Couriers', trackingNumber: 'T' };
    const far = { ...sampleOrder().address, pinCode: '600001' };
    orders.place(sampleOrder({ id: 'A', status: 'shipped', shipment, address: far }));
    orders.place(sampleOrder({ id: 'B', status: 'shipped', shipment, paymentMethod: 'online' }));
    orders.place(sampleOrder({ id: 'C', status: 'packed' }));
    const [sheet] = service.sheets();
    expect(sheet.stops.map(({ order }) => order.id)).toEqual(['B', 'A']);
    expect(sheet.toCollect).toBe(1300);
    service.start(sheet);
    expect(orders.orderById('A')).toMatchObject({ status: 'out-for-delivery' });
    expect(orders.orderById('A')?.deliveryCode).toMatch(/^\d{4}$/);
    expect(orders.orderById('C')?.status).toBe('packed');
  });
});
