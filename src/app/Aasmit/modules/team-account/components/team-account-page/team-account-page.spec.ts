import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { TeamAccountPage } from './team-account-page';

describe('TeamAccountPage', () => {
  it('shows the sign-in of the chosen role only', async () => {
    localStorage.clear();
    signInAs({ role: 'seller' });
    signInAs({ role: 'vendor' });
    const { element } = await render(TeamAccountPage, { role: 'vendor' });
    expect(element.textContent).toContain('vendor@aasmit.test');
    expect(element.textContent).not.toContain('seller@aasmit.test');
  });
});
