import { TestBed } from '@angular/core/testing';
import { TokenService } from '@shared/api/services/token.service';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fillAll, render } from '@shared/testing/render';
import { signInAs, signInResult } from '@shared/testing/sign-in-as';
import { ChangePasswordForm } from './change-password-form';

describe('ChangePasswordForm', () => {
  it('changes the password only with the old one, and stays signed in', async () => {
    localStorage.clear();
    signInAs({ role: 'customer' });
    fakeApi().on('POST /auth/change-password', refuse(400, 'The current password is wrong.'));
    const email = 'shopper@aasmit.test';
    const { element } = await render(ChangePasswordForm, { role: 'customer', email });
    fillAll(element, 'input', 'brand-new-one');
    clickText(element, 'Change password');
    await vi.waitFor(() => expect(element.textContent).toContain('password is wrong'));

    const again = { ...signInResult({ role: 'customer' }), accessToken: 'second' };
    fakeApi().on('POST /auth/change-password').on('POST /auth/sign-in', again);
    clickText(element, 'Change password');
    await vi.waitFor(() => expect(element.textContent).toContain('Your password is changed.'));
    expect(TestBed.inject(TokenService).read('customer')?.accessToken).toBe('second');
  });
});
