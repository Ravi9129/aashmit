import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { SessionService } from '../../services/session.service';
import { SignUpPage } from './sign-up-page';

describe('SignUpPage', () => {
  it('creates a shopper after the code, once for each email', async () => {
    localStorage.clear();
    const { fixture, element } = await render(SignUpPage, { returnUrl: '/checkout' });
    fill(element, 'input', 'Asha');
    fill(element, 'input[type=email]', 'shopper@aasmit.test');
    element.querySelectorAll<HTMLInputElement>('input[type=password]').forEach((input) => {
      input.value = 'long-enough';
      input.dispatchEvent(new Event('input'));
    });
    clickText(element, 'Create account');
    await fixture.whenStable();
    expect(element.textContent).toContain('already exists');
    // A seller may shop with the same email.
    fill(element, 'input[type=email]', 'seller@aasmit.test');
    clickText(element, 'Create account');
    await fixture.whenStable();
    const session = TestBed.inject(SessionService);
    expect(session.sessionOf('customer')).toBeNull();
    fill(element, 'input', element.querySelector('.test-code strong')!.textContent!);
    clickText(element, 'Confirm code');
    await fixture.whenStable();
    expect(session.sessionOf('customer')?.name).toBe('Asha');
    expect(element.querySelector('a.button')?.getAttribute('href')).toBe('/checkout');
  });
});
