import { render } from '@shared/testing/render';
import { LogisticForgotPasswordPage } from './logistic-forgot-password-page';

describe('LogisticForgotPasswordPage', () => {
  it('leads back to its own sign-in', async () => {
    localStorage.clear();
    const { element } = await render(LogisticForgotPasswordPage);
    expect(element.querySelector('form a')?.getAttribute('href')).toBe('/logistic/sign-in');
  });
});
