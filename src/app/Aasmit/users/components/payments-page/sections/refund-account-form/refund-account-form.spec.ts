import { clickText, fill, render } from '@shared/testing/render';
import { RefundAccountForm } from './refund-account-form';

describe('RefundAccountForm', () => {
  it('checks the UPI ID', async () => {
    const { fixture, element } = await render(RefundAccountForm, { upiId: '' });
    const saved: string[] = [];
    fixture.componentInstance.saved.subscribe((upiId) => saved.push(upiId));
    fill(element, 'input', 'wrong');
    clickText(element, 'Save UPI ID');
    fill(element, 'input', 'test@upi');
    clickText(element, 'Save UPI ID');
    expect(saved).toEqual(['test@upi']);
  });
});
