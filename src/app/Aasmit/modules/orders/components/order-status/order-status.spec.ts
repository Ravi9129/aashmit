import { render } from '@shared/testing/render';
import { OrderStatus } from './order-status';

describe('OrderStatus', () => {
  it('uses plain words', async () => {
    const { element } = await render(OrderStatus, { status: 'out-for-delivery' });
    expect(element.textContent).toBe('Out for delivery');
  });
});
