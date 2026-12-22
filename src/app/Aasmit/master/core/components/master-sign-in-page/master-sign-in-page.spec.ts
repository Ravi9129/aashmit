import { render } from '@shared/testing/render';
import { MasterSignInPage } from './master-sign-in-page';

describe('MasterSignInPage', () => {
  it('is only for this role', async () => {
    localStorage.clear();
    const { element } = await render(MasterSignInPage);
    expect(element.querySelector('h1')?.textContent).toBe('Master sign in');
    expect(element.querySelector('a[href="/master/forgot-password"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Sample shopper');
  });
});
