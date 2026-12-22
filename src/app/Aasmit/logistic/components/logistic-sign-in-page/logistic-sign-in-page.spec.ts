import { render } from '@shared/testing/render';
import { LogisticSignInPage } from './logistic-sign-in-page';

describe('LogisticSignInPage', () => {
  it('is only for this role', async () => {
    localStorage.clear();
    const { element } = await render(LogisticSignInPage);
    expect(element.querySelector('h1')?.textContent).toBe('Delivery sign in');
    expect(element.querySelector('a[href="/logistic/forgot-password"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Sample shopper');
  });
});
