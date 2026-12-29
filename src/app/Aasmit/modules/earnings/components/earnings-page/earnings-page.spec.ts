import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { EarningsPage } from './earnings-page';

describe('EarningsPage', () => {
  it('shows what is left', async () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    deliver(orders);
    const { fixture, element } = await render(EarningsPage);
    expect(element.querySelector('tfoot td')?.textContent).toBe('₹1,300');
    clickText(element, '1 year');
    await fixture.whenStable();
    expect(element.querySelector('[aria-pressed=true]')?.textContent).toContain('1 year');
  });
});
