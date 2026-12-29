import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { CourierPerformanceTable } from './courier-performance-table';

describe('CourierPerformanceTable', () => {
  it('shows a courier with a parcel on the way', async () => {
    localStorage.clear();
    const shipment = { courierName: 'Fast Courier', trackingNumber: 'T' };
    TestBed.inject(OrderService).place(sampleOrder({ status: 'shipped', shipment }));
    const { element } = await render(CourierPerformanceTable);
    expect(element.querySelector('tbody')?.textContent).toContain('Fast Courier');
    expect(element.textContent).toContain('Nothing yet');
  });
});
