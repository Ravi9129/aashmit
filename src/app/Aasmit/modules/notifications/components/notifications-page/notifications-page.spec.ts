import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { NotificationService } from '../../services/notification.service';
import { NotificationsPage } from './notifications-page';

describe('NotificationsPage', () => {
  it('lists the news and marks it as read', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const customerId = TestBed.inject(SessionService).customerId();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ customerId }));
    orders.advance('AAS-TEST', 'confirmed');
    const { element } = await render(NotificationsPage);
    expect(element.textContent).toContain('Order confirmed');
    expect(TestBed.inject(NotificationService).unreadCount(customerId)).toBe(0);
  });
});
