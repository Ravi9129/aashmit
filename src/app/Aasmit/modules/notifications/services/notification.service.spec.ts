import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  it('tells about order steps until they are read, only to the right shopper', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(NotificationService);
    orders.place(sampleOrder());
    expect(service.unreadCount('sample-shopper')).toBe(0);
    deliver(orders);
    expect(service.notificationsFor('sample-shopper').map(({ title }) => title)).toContain(
      'Order out for delivery',
    );
    expect(service.unreadCount('sample-shopper')).toBe(5);
    service.markRead('sample-shopper');
    expect(service.unreadCount('sample-shopper')).toBe(0);
    expect(service.notificationsFor('other')).toEqual([]);
  });
});
