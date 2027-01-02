import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { TeamAccountPage } from './team-account-page';

describe('TeamAccountPage', () => {
  it('shows the sign-in of the chosen role only', async () => {
    localStorage.clear();
    const session = TestBed.inject(SessionService);
    session.signIn({ role: 'seller', name: 'S', accountId: 'meera-crafts' });
    session.signIn({ role: 'vendor', name: 'V', accountId: 'sample-vendor' });
    const { element } = await render(TeamAccountPage, { role: 'vendor' });
    expect(element.textContent).toContain('vendor@aasmit.test');
    expect(element.textContent).not.toContain('seller@aasmit.test');
  });
});
