import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { OneTimeCodeService } from '../../services/one-time-code.service';
import { OtpForm } from './otp-form';

describe('OtpForm', () => {
  it('goes on only with the right code', async () => {
    const service = TestBed.inject(OneTimeCodeService);
    service.send('x');
    const { code } = service.codeFor('x')!;
    const { fixture, element } = await render(OtpForm, { codeId: 'x', email: 'a@aasmit.test' });
    let count = 0;
    fixture.componentInstance.verified.subscribe(() => count++);
    fill(element, 'input', code === '000000' ? '111111' : '000000');
    clickText(element, 'Confirm code');
    await fixture.whenStable();
    expect(element.textContent).toContain('This code is not right.');
    fill(element, 'input', code);
    clickText(element, 'Confirm code');
    expect(count).toBe(1);
  });
});
