import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { FAILED_DELIVERY_REASONS } from '../../data/failed-delivery-reasons.data';
import { FailedDeliveryForm } from './failed-delivery-form';

describe('FailedDeliveryForm', () => {
  it('saves the reason with the order', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ status: 'out-for-delivery' }));
    const { element } = await render(FailedDeliveryForm, {
      order: orders.orderById('AAS-TEST')!,
    });
    clickText(element, 'Save this try');
    expect(orders.orderById('AAS-TEST')!.failedDeliveries).toBeUndefined();
    fill(element, 'select', FAILED_DELIVERY_REASONS[0]);
    clickText(element, 'Save this try');
    expect(orders.orderById('AAS-TEST')!.failedDeliveries).toHaveLength(1);
  });
});
