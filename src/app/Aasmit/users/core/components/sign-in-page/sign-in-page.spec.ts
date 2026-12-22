import { render } from '@shared/testing/render';
import { SignInPage } from './sign-in-page';

describe('SignInPage', () => {
  it('lets shoppers sign in or create an account', async () => {
    localStorage.clear();
    const { element } = await render(SignInPage, { returnUrl: '/checkout' });
    expect(element.textContent).toContain('Sample shopper');
    expect(element.textContent).not.toContain('Master team');
    expect(element.querySelector('a[href="/sign-up?returnUrl=%2Fcheckout"]')).not.toBeNull();
  });
});
