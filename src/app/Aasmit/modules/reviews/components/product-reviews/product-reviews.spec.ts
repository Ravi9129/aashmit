import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { ProductReviews } from './product-reviews';

describe('ProductReviews', () => {
  beforeEach(() => localStorage.clear());

  it('filters by stars and sorts', async () => {
    const { fixture, element } = await render(ProductReviews, { productId: 'zip-travel-hoodie' });
    const titles = () =>
      [...element.querySelectorAll('app-review-item h3')].map((item) => item.textContent);
    fill(element, 'select', 'lowest');
    await fixture.whenStable();
    expect(titles()[0]).toContain('runs a little large');
    element.querySelector<HTMLButtonElement>('[aria-label^="5 stars"]')!.click();
    await fixture.whenStable();
    expect(titles().length).toBe(1);
  });

  it('lets a shopper review a delivered product', async () => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(OrderService).place(sampleOrder());
    deliver(TestBed.inject(OrderService));
    const fixture = TestBed.createComponent(ProductReviews);
    fixture.componentRef.setInput('productId', 'blue-stone-ring');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    clickText(element, 'Write a review');
    await fixture.whenStable();
    element.querySelector<HTMLInputElement>('input[type=radio]')!.click();
    fill(element, 'app-form-field input', 'Stone fell out');
    fill(element, 'textarea', 'After one day.');
    clickText(element, 'Save review');
    await fixture.whenStable();
    expect(element.textContent).toContain('Stone fell out');
    expect(element.textContent).toContain('Change your review');
  });
});
