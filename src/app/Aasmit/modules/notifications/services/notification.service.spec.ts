import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { SupportTicketService } from '@modules/support/services/support-ticket.service';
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

  it('tells about an answer of the support team', () => {
    localStorage.clear();
    const support = TestBed.inject(SupportTicketService);
    const service = TestBed.inject(NotificationService);
    const owner = { role: 'customer', name: 'Me', accountId: 'me' } as const;
    support.create(owner, { subject: 'Late parcel', orderId: '', text: 'Where is it?' });
    expect(service.notificationsFor('me')).toEqual([]);
    support.reply(support.tickets()[0].id, 'team', 'Tomorrow.');
    expect(service.notificationsFor('me')[0]).toMatchObject({
      text: 'Late parcel',
      path: '/support',
    });
  });
});
