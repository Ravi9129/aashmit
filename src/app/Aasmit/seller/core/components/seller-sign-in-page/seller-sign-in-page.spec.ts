import { render } from '@shared/testing/render';
import { SellerSignInPage } from './seller-sign-in-page';

describe('SellerSignInPage', () => {
  it('is only for this role', async () => {
    localStorage.clear();
    const { element } = await render(SellerSignInPage);
    expect(element.querySelector('h1')?.textContent).toBe('Seller sign in');
    expect(element.querySelector('a[href="/seller/forgot-password"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Sample shopper');
  });
});
