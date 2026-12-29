import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { OrderService } from '../../services/order.service';
import { sampleOrder } from '../../testing/sample-order';
import { OrderActions } from './order-actions';

describe('OrderActions', () => {
  it('offers only the allowed step, and needs a courier to ship', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    const fixture = TestBed.createComponent(OrderActions);
    const element: HTMLElement = fixture.nativeElement;
    const refresh = async () => {
      fixture.componentRef.setInput('order', orders.orderById('AAS-TEST'));
      await fixture.whenStable();
    };
    fixture.componentRef.setInput('allowedSteps', ['shipped']);
    await refresh();
    expect(element.querySelector('.button:not(dialog *)')).toBeNull();

    orders.advance('AAS-TEST', 'confirmed');
    orders.advance('AAS-TEST', 'packed');
    await refresh();
    clickText(element, 'Hand to courier');
    expect(orders.orderById('AAS-TEST')?.status).toBe('packed');
    fill(element, 'select', 'Sample Courier');
    fill(element, 'input', 'TRACK1');
    clickText(element, 'Hand to courier');
    expect(orders.orderById('AAS-TEST')?.shipment).toEqual({
      courierName: 'Sample Courier',
      trackingNumber: 'TRACK1',
    });
  });

  it('delivers only with the code of the shopper', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ status: 'shipped' }));
    orders.advance('AAS-TEST', 'out-for-delivery');
    const order = orders.orderById('AAS-TEST')!;
    const { fixture, element } = await render(OrderActions, { order, allowedSteps: ['delivered'] });
    clickText(element, 'Mark as delivered');
    await fixture.whenStable();
    expect(element.textContent).toContain('This delivery code is not right.');
    expect(orders.orderById('AAS-TEST')?.status).toBe('out-for-delivery');
    fill(element, 'input[type=tel]', order.deliveryCode!);
    clickText(element, 'Mark as delivered');
    expect(orders.orderById('AAS-TEST')?.status).toBe('delivered');
  });
});
