import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { ReferralService } from '../../services/referral.service';
import { inviteCode } from '../../utils/invite-code';
import { InvitePage } from './invite-page';

describe('InvitePage', () => {
  it('shows the code and who joined', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(ReferralService).join('friend', 'Ravi', inviteCode('sample-shopper'));
    const { element } = await render(InvitePage);
    expect(element.querySelector('.code')?.textContent).toBe(inviteCode('sample-shopper'));
    expect(element.textContent).toContain('Ravi joined');
    expect(element.textContent).toContain('After the first order');
  });
});
