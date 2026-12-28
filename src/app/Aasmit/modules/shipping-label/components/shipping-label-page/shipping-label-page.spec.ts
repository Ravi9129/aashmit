import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { ShippingLabelPage } from './shipping-label-page';

describe('ShippingLabelPage', () => {
  it('shows the address and the cash to collect', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const { fixture, element } = await render(ShippingLabelPage, {
      orderId: 'AAS-TEST',
      scope: 'all',
      basePath: '/master/orders',
    });
    expect(element.textContent).toContain(sampleOrder().address.fullName);
    expect(element.textContent).toContain('Collect ₹');
    TestBed.inject(OrderService).cancel('AAS-TEST', 'x');
    await fixture.whenStable();
    expect(element.textContent).toContain('No label for this order');
  });
});
