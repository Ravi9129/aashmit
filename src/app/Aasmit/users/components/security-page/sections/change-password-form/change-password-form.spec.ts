import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { TEST_PASSWORD } from '../../../../core/data/test-users.data';
import { TestUserService } from '../../../../core/services/test-user.service';
import { ChangePasswordForm } from './change-password-form';

describe('ChangePasswordForm', () => {
  it('changes the password only with the old one', async () => {
    localStorage.clear();
    const email = 'shopper@aasmit.test';
    const users = TestBed.inject(TestUserService);
    const { fixture, element } = await render(ChangePasswordForm, { email });
    const send = async (current: string) => {
      const values = [current, 'brand-new-one', 'brand-new-one'];
      element.querySelectorAll('input').forEach((field, index) => {
        field.value = values[index];
        field.dispatchEvent(new Event('input'));
      });
      clickText(element, 'Change password');
      await fixture.whenStable();
    };
    await send('not-right');
    expect(element.textContent).toContain('is not right');
    await send(TEST_PASSWORD);
    expect(element.textContent).toContain('Your password is changed.');
    expect(users.find('customer', email, 'brand-new-one')).toBeDefined();
  });
});
