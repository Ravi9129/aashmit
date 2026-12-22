import { TestBed } from '@angular/core/testing';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { OrderService } from '../../services/order.service';
import { sampleOrder } from '../../testing/sample-order';
import { OrderPlacedPage } from './order-placed-page';

describe('OrderPlacedPage', () => {
  it('shows only your own order', async () => {
    localStorage.clear();
    TestBed.inject(OrderService).place(sampleOrder());
    const fixture = TestBed.createComponent(OrderPlacedPage);
    fixture.componentRef.setInput('checkoutId', 'CHK-TEST');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Order not found');
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Pay ₹1,300 in cash');
  });
});
