import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { RunSheetPage } from './run-sheet-page';

describe('RunSheetPage', () => {
  it('starts the delivery of a courier', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const at = (courierName: string) => ({ courierName, trackingNumber: 'T' });
    orders.place(sampleOrder({ id: 'A', status: 'shipped', shipment: at('One') }));
    orders.place(sampleOrder({ id: 'B', status: 'shipped', shipment: at('Two') }));
    const { fixture, element } = await render(RunSheetPage);
    clickText(element, 'Two (1)');
    await fixture.whenStable();
    clickText(element, 'Start delivery (1)');
    expect(orders.orderById('A')?.status).toBe('shipped');
    expect(orders.orderById('B')?.status).toBe('out-for-delivery');
  });

  it('is empty without parcels', async () => {
    localStorage.clear();
    const { element } = await render(RunSheetPage);
    expect(element.textContent).toContain('No parcels with a courier');
  });
});
