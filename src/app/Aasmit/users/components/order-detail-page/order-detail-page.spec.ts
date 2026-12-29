import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, fill } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { TEST_USERS } from '../../core/data/test-users.data';
import { SessionService } from '../../core/services/session.service';
import { OrderDetailPage } from './order-detail-page';

describe('OrderDetailPage', () => {
  const open = async () => {
    const fixture = TestBed.createComponent(OrderDetailPage);
    fixture.componentRef.setInput('orderId', 'AAS-TEST');
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  };

  beforeEach(() => {
    localStorage.clear();
    stubDialog();
    TestBed.inject(OrderService).place(sampleOrder());
  });

  it('is private to the shopper who ordered', async () => {
    const { element } = await open();
    expect(element.textContent).toContain('Order not found');
  });

  it('allows cancelling before shipping and returning after delivery', async () => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const { fixture, element } = await open();
    expect(element.textContent).toContain('Cancel order');
    deliver(TestBed.inject(OrderService));
    await fixture.whenStable();
    expect(element.textContent).toContain('Return or exchange');
    clickText(element, 'Return or exchange');
    await fixture.whenStable();
    fill(element, 'app-return-form fieldset select', '1');
    fill(element, 'app-return-form .field-grid select', 'Damaged or faulty');
    clickText(element, 'Send request');
    await fixture.whenStable();
    expect(TestBed.inject(ReturnRequestService).requests()[0].refundAmount).toBe(650);
    expect(element.textContent).toContain('Requested');
  });
});
