import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { OrderService } from '../../services/order.service';
import { sampleOrder } from '../../testing/sample-order';
import { TeamOrderPage } from './team-order-page';

describe('TeamOrderPage', () => {
  it('moves the order one step', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    const { fixture, element } = await render(TeamOrderPage, {
      orderId: 'AAS-TEST',
      scope: 'all',
      basePath: '/master/orders',
      allowedSteps: ['confirmed'],
    });
    clickText(element, 'Confirm order');
    await fixture.whenStable();
    expect(orders.orderById('AAS-TEST')?.status).toBe('confirmed');
    expect(element.textContent).not.toContain('Mark as packed');
  });
});
