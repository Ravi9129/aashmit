import { clickText, fill, render } from '@shared/testing/render';
import { CouponForm } from './coupon-form';

describe('CouponForm', () => {
  it('sends the code and shows why it failed', async () => {
    const { fixture, element } = await render(CouponForm, { check: null });
    const codes: string[] = [];
    fixture.componentInstance.applied.subscribe((code) => codes.push(code));
    fill(element, 'input', 'NOPE');
    clickText(element, 'Apply');
    expect(codes).toEqual(['NOPE']);
    fixture.componentRef.setInput('check', { problem: 'This code is not valid.' });
    await fixture.whenStable();
    expect(element.textContent).toContain('This code is not valid.');
  });
});
