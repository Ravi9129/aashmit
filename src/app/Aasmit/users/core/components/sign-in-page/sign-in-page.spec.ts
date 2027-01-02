import { render } from '@shared/testing/render';
import { SignInPage } from './sign-in-page';

describe('SignInPage', () => {
  it('lets shoppers sign in or create an account', async () => {
    const { element } = await render(SignInPage, { returnUrl: '/checkout' });
    expect(element.querySelector('input[type=password]')).not.toBeNull();
    expect(element.querySelector('a[href="/sign-up?returnUrl=%2Fcheckout"]')).not.toBeNull();
  });
});
