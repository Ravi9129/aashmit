import { render } from '@shared/testing/render';
import { MasterForgotPasswordPage } from './master-forgot-password-page';

describe('MasterForgotPasswordPage', () => {
  it('leads back to its own sign-in', async () => {
    localStorage.clear();
    const { element } = await render(MasterForgotPasswordPage);
    expect(element.querySelector('form a')?.getAttribute('href')).toBe('/master/sign-in');
  });
});
