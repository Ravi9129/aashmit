import { render } from '@shared/testing/render';
import { VendorSignInPage } from './vendor-sign-in-page';

describe('VendorSignInPage', () => {
  it('is only for this role', async () => {
    localStorage.clear();
    const { element } = await render(VendorSignInPage);
    expect(element.querySelector('h1')?.textContent).toBe('Vendor sign in');
    expect(element.querySelector('a[href="/vendor/forgot-password"]')).not.toBeNull();
    expect(element.textContent).not.toContain('Sample shopper');
  });
});
