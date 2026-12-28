import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { TrackOrderPage } from './track-order-page';

describe('TrackOrderPage', () => {
  it('shows the steps only for the right phone', async () => {
    localStorage.clear();
    const order = sampleOrder();
    TestBed.inject(OrderService).place(order);
    const { fixture, element } = await render(TrackOrderPage);
    fill(element, 'input[type="text"]', order.id);
    fill(element, 'input[type="tel"]', '9999999999');
    clickText(element, 'Track order');
    await fixture.whenStable();
    expect(element.querySelector('[role="alert"]')).not.toBeNull();
    fill(element, 'input[type="tel"]', order.address.phone);
    clickText(element, 'Track order');
    await fixture.whenStable();
    expect(element.querySelector('app-order-timeline')).not.toBeNull();
  });
});
