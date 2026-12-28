import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { RewardsPage } from './rewards-page';

describe('RewardsPage', () => {
  it('lists points that wait for the return days', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const customerId = TestBed.inject(SessionService).customerId();
    TestBed.inject(OrderService).place(sampleOrder({ customerId, rewardPercent: 2 }));
    const { element } = await render(RewardsPage);
    expect(element.querySelector('tbody')?.textContent).toContain('26');
    expect(element.textContent).toContain('not ready yet');
  });
});
