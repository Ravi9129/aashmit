import { forgotPasswordPath, pathAfterSignIn, signInPath } from './account-paths';

describe('account paths', () => {
  it('gives every role its own pages', () => {
    expect(signInPath('customer')).toBe('/sign-in');
    expect(signInPath('seller')).toBe('/seller/sign-in');
    expect(forgotPasswordPath('master')).toBe('/master/forgot-password');
  });

  it('returns only to a page of the role on this site', () => {
    expect(pathAfterSignIn('customer', '/checkout')).toBe('/checkout');
    expect(pathAfterSignIn('customer', '//evil.example')).toBe('/dashboard');
    expect(pathAfterSignIn('customer', '/seller/products')).toBe('/dashboard');
    expect(pathAfterSignIn('master', '/seller/products')).toBe('/master');
    expect(pathAfterSignIn('seller', '/seller/orders')).toBe('/seller/orders');
    expect(pathAfterSignIn('vendor')).toBe('/vendor');
  });
});
