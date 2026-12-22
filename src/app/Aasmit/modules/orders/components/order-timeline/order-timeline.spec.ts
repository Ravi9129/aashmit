import { render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { OrderTimeline } from './order-timeline';

describe('OrderTimeline', () => {
  it('shows all steps, and only the real ones after cancelling', async () => {
    const { fixture, element } = await render(OrderTimeline, { order: sampleOrder() });
    expect(element.querySelectorAll('li').length).toBe(6);
    expect(element.querySelectorAll('.done').length).toBe(1);
    const events = [
      ...sampleOrder().events,
      { status: 'cancelled', on: '2026-12-23T11:00:00.000Z', note: 'Ordered twice' },
    ];
    fixture.componentRef.setInput('order', sampleOrder({ status: 'cancelled', events } as never));
    await fixture.whenStable();
    expect(element.querySelectorAll('li').length).toBe(2);
    expect(element.textContent).toContain('Ordered twice');
  });
});
