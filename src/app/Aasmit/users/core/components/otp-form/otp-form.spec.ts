import { clickText, fill, render } from '@shared/testing/render';
import { OtpForm } from './otp-form';

describe('OtpForm', () => {
  it('gives only a code of 6 digits, and shows why it did not work', async () => {
    const { fixture, element } = await render(OtpForm, { email: 'a@aasmit.test' });
    const codes: string[] = [];
    fixture.componentInstance.entered.subscribe((code) => codes.push(code));
    fill(element, 'input', '12');
    clickText(element, 'Confirm code');
    fill(element, 'input', ' 123456 ');
    clickText(element, 'Confirm code');
    expect(codes).toEqual(['123456']);
    fixture.componentRef.setInput('problem', 'The code is wrong.');
    await fixture.whenStable();
    expect(element.querySelector('[role=alert]')?.textContent).toContain('wrong');
  });
});
