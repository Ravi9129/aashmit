import { render } from '@shared/testing/render';
import { DealCountdown } from './deal-countdown';

describe('DealCountdown', () => {
  it('shows days, or hours with seconds', async () => {
    const at = (ms: number) => new Date(Date.now() + ms).toISOString();
    const { fixture, element } = await render(DealCountdown, { endsOn: at(2 * 86_400_000 + 5000) });
    expect(element.textContent).toContain('ends in 2d 0h 0m');
    fixture.componentRef.setInput('endsOn', at(3_605_000));
    await fixture.whenStable();
    expect(element.textContent).toContain('ends in 1h 0m');
  });
});
