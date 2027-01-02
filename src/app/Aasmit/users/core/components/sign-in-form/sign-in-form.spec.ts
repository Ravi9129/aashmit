import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { signInResult } from '@shared/testing/sign-in-as';
import { UserRole } from '../../models/session.model';
import { SessionService } from '../../services/session.service';
import { SignInForm } from './sign-in-form';

describe('SignInForm', () => {
  beforeEach(() => localStorage.clear());

  const signIn = async (role: UserRole, returnUrl = '/') => {
    const { fixture, element } = await render(SignInForm, { role, returnUrl });
    fill(element, 'input[type=email]', 'asha@aasmit.test');
    fill(element, 'input[type=password]', 'long-enough');
    clickText(element, 'Sign in');
    await vi.waitFor(() => expect(element.querySelector('button')!.disabled).toBe(false));
    await fixture.whenStable();
    return { element, url: TestBed.inject(Router).url };
  };

  it('asks the API for the role and returns to the page that asked', async () => {
    fakeApi().on('POST /auth/sign-in', signInResult({ role: 'customer', name: 'Asha' }));
    expect((await signIn('customer', '/checkout')).url).toBe('/checkout');
    expect(TestBed.inject(SessionService).sessionOf('customer')?.name).toBe('Asha');
    expect(fakeApi().bodies('POST /auth/sign-in')).toEqual([
      { role: 'customer', email: 'asha@aasmit.test', password: 'long-enough' },
    ]);
  });

  it('ignores another site or an area of another role', async () => {
    fakeApi().on('POST /auth/sign-in', signInResult({ role: 'customer' }));
    expect((await signIn('customer', '//evil.example')).url).toBe('/dashboard');
    fakeApi().on('POST /auth/sign-in', signInResult({ role: 'master' }));
    expect((await signIn('master', '/seller/products')).url).toBe('/master');
  });

  it('says when the password is wrong, and when there were too many tries', async () => {
    fakeApi().on('POST /auth/sign-in', refuse(401, 'Email or password is wrong.'));
    expect((await signIn('seller')).element.textContent).toContain('is wrong for this sign-in');
    expect(TestBed.inject(SessionService).sessionOf('seller')).toBeNull();
    fakeApi().on('POST /auth/sign-in', refuse(429, ''));
    expect((await signIn('seller')).element.textContent).toContain('Wait a minute');
  });
});
