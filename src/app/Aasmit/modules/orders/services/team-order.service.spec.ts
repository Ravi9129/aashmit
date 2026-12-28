import { TestBed } from '@angular/core/testing';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { TeamScope } from '../models/team-scope.model';
import { sampleOrder } from '../testing/sample-order';
import { OrderService } from './order.service';
import { TeamOrderService } from './team-order.service';

describe('TeamOrderService', () => {
  it('shows each team only its orders', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ id: 'A', sellerId: 'meera-crafts' }));
    orders.place(sampleOrder({ id: 'B', status: 'packed' }));
    TestBed.inject(SessionService).signIn(
      TEST_USERS.find(({ accountId }) => accountId === 'meera-crafts')!,
    );
    const team = TestBed.inject(TeamOrderService);
    const ids = (scope: TeamScope) => team.orders(scope).map(({ id }) => id);
    expect(ids('own')).toEqual(['A']);
    expect(ids('delivery')).toEqual(['B']);
    orders.place(
      sampleOrder({
        id: 'C',
        status: 'cancelled',
        failedDeliveries: [{ on: '2026-01-01', reason: 'x' }],
      }),
    );
    expect(ids('delivery')).toContain('C');
    expect(ids('all').length).toBe(3);
  });
});
