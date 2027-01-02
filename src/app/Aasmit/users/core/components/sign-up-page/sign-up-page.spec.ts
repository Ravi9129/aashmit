import { TestBed } from '@angular/core/testing';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, fillAll, render } from '@shared/testing/render';
import { signInResult } from '@shared/testing/sign-in-as';
import { SessionService } from '../../services/session.service';
import { SignUpPage } from './sign-up-page';

describe('SignUpPage', () => {
  it('creates a shopper only with the right code', async () => {
    localStorage.clear();
    fakeApi()
      .on('POST /auth/register/send-code')
      .on('POST /auth/register', refuse(400, 'The code is wrong or too old.'));
    const { element } = await render(SignUpPage, { returnUrl: '/checkout', invite: 'ABC123' });
    fill(element, 'input', 'Asha');
    fill(element, 'input[type=email]', 'asha@aasmit.test');
    fillAll(element, 'input[type=password]', 'long-enough');
    clickText(element, 'Create account');
    await vi.waitFor(() => expect(element.textContent).toContain('6-digit code'));

    fill(element, 'input', '123456');
    clickText(element, 'Confirm code');
    await vi.waitFor(() => expect(element.textContent).toContain('wrong or too old'));
    const session = TestBed.inject(SessionService);
    expect(session.sessionOf('customer')).toBeNull();

    fakeApi().on('POST /auth/register', signInResult({ role: 'customer', name: 'Asha' }));
    clickText(element, 'Confirm code');
    await vi.waitFor(() => expect(element.textContent).toContain('Your account is ready'));
    expect(session.sessionOf('customer')?.name).toBe('Asha');
    expect(fakeApi().bodies('POST /auth/register')[1]).toEqual({
      fullName: 'Asha',
      email: 'asha@aasmit.test',
      password: 'long-enough',
      inviteCode: 'ABC123',
      code: '123456',
    });
    expect(element.querySelector('a.button')?.getAttribute('href')).toBe('/checkout');
  });
});
