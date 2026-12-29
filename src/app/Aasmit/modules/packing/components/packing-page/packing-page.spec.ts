import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { PackingPage } from './packing-page';

describe('PackingPage', () => {
  it('confirms and packs all orders of the seller', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'S', accountId: 'aasmit' });
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    orders.place(sampleOrder({ id: 'OTHER', sellerId: 'meera-crafts' }));
    const { fixture, element } = await render(PackingPage);
    for (const label of ['Confirm (1)', 'Mark as packed (1)']) {
      element.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
      await fixture.whenStable();
      clickText(element, label);
      await fixture.whenStable();
    }
    expect(orders.orderById('AAS-TEST')?.status).toBe('packed');
    expect(orders.orderById('OTHER')?.status).toBe('placed');
  });
});
