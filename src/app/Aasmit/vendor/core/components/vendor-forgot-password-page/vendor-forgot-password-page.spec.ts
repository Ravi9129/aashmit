import { render } from '@shared/testing/render';
import { VendorForgotPasswordPage } from './vendor-forgot-password-page';

describe('VendorForgotPasswordPage', () => {
  it('leads back to its own sign-in', async () => {
    localStorage.clear();
    const { element } = await render(VendorForgotPasswordPage);
    expect(element.querySelector('form a')?.getAttribute('href')).toBe('/vendor/sign-in');
  });
});
