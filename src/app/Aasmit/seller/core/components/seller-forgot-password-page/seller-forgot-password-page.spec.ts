import { render } from '@shared/testing/render';
import { SellerForgotPasswordPage } from './seller-forgot-password-page';

describe('SellerForgotPasswordPage', () => {
  it('leads back to its own sign-in', async () => {
    localStorage.clear();
    const { element } = await render(SellerForgotPasswordPage);
    expect(element.querySelector('form a')?.getAttribute('href')).toBe('/seller/sign-in');
  });
});
