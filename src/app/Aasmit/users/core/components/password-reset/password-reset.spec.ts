import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, fillAll, render } from '@shared/testing/render';
import { PasswordReset } from './password-reset';

describe('PasswordReset', () => {
  it('goes back to the code when the API refuses it', async () => {
    fakeApi()
      .on('POST /auth/send-code')
      .on('POST /auth/reset-password', refuse(400, 'The code is wrong or too old.'));
    const { fixture, element } = await render(PasswordReset, { role: 'seller' });
    fill(element, 'input', 'seller@aasmit.test');
    clickText(element, 'Send code');
    await vi.waitFor(() => expect(element.textContent).toContain('6-digit code'));
    const save = async () => {
      fill(element, 'input', '123456');
      clickText(element, 'Confirm code');
      await fixture.whenStable();
      fillAll(element, 'input', 'brand-new-1');
      clickText(element, 'Save new password');
    };
    await save();
    await vi.waitFor(() => expect(element.textContent).toContain('wrong or too old'));

    fakeApi().on('POST /auth/reset-password');
    await save();
    await vi.waitFor(() => expect(element.textContent).toContain('Password changed'));
    expect(fakeApi().bodies('POST /auth/reset-password')[1]).toEqual({
      role: 'seller',
      email: 'seller@aasmit.test',
      code: '123456',
      newPassword: 'brand-new-1',
    });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/seller/sign-in');
  });
});
