import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_PASSWORD } from '../../data/test-users.data';
import { UserRole } from '../../models/session.model';
import { SessionService } from '../../services/session.service';
import { SignInForm } from './sign-in-form';

describe('SignInForm', () => {
  const signIn = async (
    role: UserRole,
    email: string,
    returnUrl = '/',
    password = TEST_PASSWORD,
  ) => {
    localStorage.clear();
    const { fixture, element } = await render(SignInForm, { role, returnUrl });
    fill(element, 'input[type=email]', email);
    fill(element, 'input[type=password]', password);
    clickText(element.querySelector('form')!, 'Sign in');
    await fixture.whenStable();
    return { element, url: TestBed.inject(Router).url };
  };

  it('returns to the page that asked', async () => {
    expect((await signIn('customer', 'shopper@aasmit.test', '/checkout')).url).toBe('/checkout');
  });

  it('ignores another site or an area of another role', async () => {
    expect((await signIn('customer', 'shopper@aasmit.test', '//evil.example')).url).toBe(
      '/dashboard',
    );
    expect((await signIn('master', 'master@aasmit.test', '/seller/products')).url).toBe('/master');
  });

  it('refuses a wrong password and an account of another role', async () => {
    const wrong = await signIn('master', 'master@aasmit.test', '/', 'wrong');
    expect(wrong.element.textContent).toContain('is wrong');
    const other = await signIn('seller', 'shopper@aasmit.test');
    expect(other.element.textContent).toContain('is wrong');
    expect(TestBed.inject(SessionService).sessionOf('seller')).toBeNull();
  });

  it('lists only the test users of the role', async () => {
    localStorage.clear();
    const { fixture, element } = await render(SignInForm, { role: 'logistic' });
    expect(element.querySelectorAll('li').length).toBe(1);
    clickText(element, 'Delivery team');
    await fixture.whenStable();
    clickText(element.querySelector('form')!, 'Sign in');
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/logistic');
  });
});
