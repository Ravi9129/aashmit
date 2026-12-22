import { clickText, fill, render } from '@shared/testing/render';
import { NewPasswordForm } from './new-password-form';

describe('NewPasswordForm', () => {
  it('needs the same password twice', async () => {
    const { fixture, element } = await render(NewPasswordForm);
    const saved: string[] = [];
    fixture.componentInstance.saved.subscribe((password) => saved.push(password));
    const [first, second] = element.querySelectorAll('input');
    first.id = 'first';
    second.id = 'second';
    fill(element, '#first', 'long-enough');
    clickText(element, 'Save new password');
    fill(element, '#second', 'long-enough');
    clickText(element, 'Save new password');
    expect(saved).toEqual(['long-enough']);
  });
});
