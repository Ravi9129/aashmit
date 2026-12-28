import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { FollowButton } from './follow-button';

describe('FollowButton', () => {
  it('follows for the signed-in shopper', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const { fixture, element } = await render(FollowButton, { sellerId: 'aasmit' });
    clickText(element, 'Follow store');
    await fixture.whenStable();
    expect(element.textContent).toContain('Following');
  });
});
