import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { MyReviewsPage } from './my-reviews-page';

describe('MyReviewsPage', () => {
  it('writes a review of a delivered product', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({
      role: 'customer',
      name: 'Asha',
      accountId: 'sample-shopper',
    });
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    deliver(orders);
    const { fixture, element } = await render(MyReviewsPage);
    clickText(element, 'Write a review');
    await fixture.whenStable();
    element.querySelectorAll<HTMLInputElement>('input[type=radio]')[4].click();
    fill(element, 'input[type=text]', 'Lovely');
    fill(element, 'textarea', 'It shines');
    element.querySelector('form')!.requestSubmit();
    await fixture.whenStable();
    expect(element.textContent).toContain('Written by you');
    expect(element.textContent).toContain('Nothing is waiting');
  });
});
