import { render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { OrderView } from './order-view';

describe('OrderView', () => {
  it('puts products, tracking, address and payment on one page', async () => {
    localStorage.clear();
    const { element } = await render(OrderView, { order: sampleOrder() });
    for (const text of ['Blue Stone Ring', 'Tracking', 'Test Shopper', '₹1,300']) {
      expect(element.textContent).toContain(text);
    }
  });
});
