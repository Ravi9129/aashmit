import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { TeamReceiptPage } from './team-receipt-page';

describe('TeamReceiptPage', () => {
  it('has a receipt until the order is cancelled', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    const { fixture, element } = await render(TeamReceiptPage, {
      orderId: 'AAS-TEST',
      scope: 'all',
      basePath: '/master/orders',
    });
    expect(element.textContent).toContain('RC-AAS-TEST');
    orders.cancel('AAS-TEST', 'x');
    await fixture.whenStable();
    expect(element.textContent).toContain('No receipt for this order');
  });
});
