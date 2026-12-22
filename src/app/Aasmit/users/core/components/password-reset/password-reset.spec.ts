import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_PASSWORD } from '../../data/test-users.data';
import { TestUserService } from '../../services/test-user.service';
import { PasswordReset } from './password-reset';

describe('PasswordReset', () => {
  it('changes the password only after the code', async () => {
    localStorage.clear();
    const { fixture, element } = await render(PasswordReset, { role: 'seller' });
    fill(element, 'input', 'shopper@aasmit.test');
    clickText(element, 'Send code');
    await fixture.whenStable();
    expect(element.textContent).toContain('There is no account');
    fill(element, 'input', 'seller@aasmit.test');
    clickText(element, 'Send code');
    await fixture.whenStable();
    fill(element, 'input', element.querySelector('.test-code strong')!.textContent!);
    clickText(element, 'Confirm code');
    await fixture.whenStable();
    element.querySelectorAll('input').forEach((input) => {
      input.value = 'brand-new-1';
      input.dispatchEvent(new Event('input'));
    });
    clickText(element, 'Save new password');
    await fixture.whenStable();
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/seller/sign-in');
    const users = TestBed.inject(TestUserService);
    expect(users.find('seller', 'seller@aasmit.test', 'brand-new-1')).toBeDefined();
    expect(users.find('seller', 'seller@aasmit.test', TEST_PASSWORD)).toBeUndefined();
  });
});
