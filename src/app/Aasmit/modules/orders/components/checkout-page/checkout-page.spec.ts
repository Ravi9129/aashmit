import { TestBed } from '@angular/core/testing';
import { CartService } from '@modules/products/bag/services/cart.service';
import { provideTestPayments } from '@modules/payments/testing/provide-test-payments';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { clickText } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { OrderService } from '../../services/order.service';
import { sampleOrder } from '../../testing/sample-order';
import { CheckoutPage } from './checkout-page';

describe('CheckoutPage', () => {
  it('needs an address, then places the order', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideTestPayments()] });
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(CartService).add(
      TestBed.inject(CatalogService).productById('blue-stone-ring')!,
      undefined,
      2,
    );
    const fixture = TestBed.createComponent(CheckoutPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    clickText(element, 'Place order');
    await fixture.whenStable();
    expect(element.textContent).toContain('Add a delivery address first.');

    const { address } = sampleOrder();
    const values = Object.entries(address);
    element.querySelectorAll<HTMLInputElement>('app-address-form input').forEach((field, index) => {
      field.value = values[index][1];
      field.dispatchEvent(new Event('input'));
    });
    clickText(element, 'Save address');
    await fixture.whenStable();
    clickText(element, 'Place order');
    await fixture.whenStable();
    const [order] = TestBed.inject(OrderService).ordersByCustomer('sample-shopper');
    expect(order.address).toEqual(address);
    expect(order.lines[0]).toMatchObject({ color: 'Silver and blue', quantity: 2 });
  });
});
