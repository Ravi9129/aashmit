import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { OrderCard } from './order-card';

describe('OrderCard', () => {
  it('names the first product and opens the order', async () => {
    localStorage.clear();
    const { element } = await render(OrderCard, { order: sampleOrder() });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/orders/AAS-TEST');
    expect(element.textContent).toContain('Silver and blue');
  });
});
