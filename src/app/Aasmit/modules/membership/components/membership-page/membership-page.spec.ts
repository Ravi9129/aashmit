import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { MembershipPage } from './membership-page';

describe('MembershipPage', () => {
  it('shows a new shopper the way to the next level', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const { element } = await render(MembershipPage);
    expect(element.querySelector('h2')?.textContent).toBe('Member');
    expect(element.textContent).toContain('₹5,000 more to become');
    expect(element.querySelector('.current')?.textContent).toContain('2%');
  });
});
