import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { WishlistService } from '@modules/products/wishlist/services/wishlist.service';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { DashboardPage } from './dashboard-page';

describe('DashboardPage', () => {
  it('shows the orders of the signed-in shopper and the saved products', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const { fixture, element } = await render(DashboardPage);
    expect(element.textContent).toContain('You have not ordered anything yet');
    expect(element.textContent).toContain('Nothing saved yet');

    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(WishlistService).toggle('blue-stone-ring');
    await fixture.whenStable();
    expect(element.textContent).toContain('AAS-TEST');
    expect(element.querySelector('app-saved-products h3')?.textContent).toContain(
      'Blue Stone Ring',
    );
  });
});
