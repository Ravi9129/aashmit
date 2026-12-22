import { render } from '@shared/testing/render';
import { ForgotPasswordPage } from './forgot-password-page';

describe('ForgotPasswordPage', () => {
  it('leads back to the sign-in of shoppers', async () => {
    localStorage.clear();
    const { element } = await render(ForgotPasswordPage);
    expect(element.querySelector('app-password-reset a')?.getAttribute('href')).toBe('/sign-in');
  });
});
