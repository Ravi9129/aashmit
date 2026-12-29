import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { ChangeDeliveryForm } from './change-delivery-form';

describe('ChangeDeliveryForm', () => {
  it('saves a note without another address', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    const { fixture, element } = await render(ChangeDeliveryForm, { order: sampleOrder() });
    let isClosed = false;
    fixture.componentInstance.closed.subscribe(() => (isClosed = true));
    fill(element, '#delivery-note', 'Leave with the guard');
    clickText(element, 'Save changes');
    expect(isClosed).toBe(true);
    expect(orders.orderById('AAS-TEST')?.deliveryNote).toBe('Leave with the guard');
  });
});
