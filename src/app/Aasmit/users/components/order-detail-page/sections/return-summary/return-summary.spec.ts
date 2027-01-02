import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { ReturnSummary } from './return-summary';

describe('ReturnSummary', () => {
  it('shows the refund and the reply', async () => {
    const request = {
      lines: [{ ...sampleOrder().lines[0], quantity: 1 }],
      reason: 'Damaged or faulty',
      resolution: 'refund',
      refundAmount: 650,
      status: 'requested',
    };
    const { fixture, element } = await render(ReturnSummary, { request });
    expect(element.textContent).toContain('₹650');
    const statusReason = 'Photo needed';
    fixture.componentRef.setInput('request', { ...request, status: 'rejected', statusReason });
    await fixture.whenStable();
    expect(element.textContent).toContain('Photo needed');
    expect(element.textContent).not.toContain('₹650');
  });
});
