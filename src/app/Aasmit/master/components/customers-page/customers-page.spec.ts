import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { fill, render } from '@shared/testing/render';
import { CustomersPage } from './customers-page';

describe('CustomersPage', () => {
  it('finds a customer', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const { fixture, element } = await render(CustomersPage);
    expect(element.querySelector('td')?.textContent?.trim()).toBe('Test Shopper');
    fill(element, 'input', 'delhi');
    await fixture.whenStable();
    expect(element.textContent).toContain('No customers here');
  });
});
