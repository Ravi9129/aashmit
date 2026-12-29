import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerDashboardPage } from './seller-dashboard-page';

describe('SellerDashboardPage', () => {
  it('counts what needs attention', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[2]);
    TestBed.inject(OrderService).place(sampleOrder());
    TestBed.inject(ListedProductService).setStock('blue-stone-ring', 'silver-and-blue', 1);
    const fixture = TestBed.createComponent(SellerDashboardPage);
    await fixture.whenStable();
    const numbers = [...fixture.nativeElement.querySelectorAll('app-stat-tile strong')].map(
      (item: HTMLElement) => item.textContent,
    );
    expect(numbers[0]).toBe('1');
    expect(numbers[2]).toBe('16');
    expect(Number(numbers[3])).toBeGreaterThan(0);
  });
});
