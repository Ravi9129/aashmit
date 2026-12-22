import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CashOnDeliveryPage } from './cash-on-delivery-page';

describe('CashOnDeliveryPage', () => {
  it('deposits the cash of a courier', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    deliver(orders);
    const { fixture, element } = await render(CashOnDeliveryPage);
    expect(element.textContent).toContain('Test Courier: ₹1,300');
    fill(element, 'app-reference-form input', 'SLIP1');
    clickText(element, 'Save deposit');
    await fixture.whenStable();
    expect(element.textContent).toContain('No cash to deposit');
    expect(element.querySelector('td')?.textContent).toBe('Test Courier');
  });
});
