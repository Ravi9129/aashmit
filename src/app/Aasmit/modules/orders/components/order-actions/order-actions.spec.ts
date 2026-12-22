import { TestBed } from '@angular/core/testing';
import { clickText, fill } from '@shared/testing/render';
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
});
