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

  it('links to the receipt, except for a cancelled order', async () => {
    const receipt = 'a[href="/orders/AAS-TEST/receipt"]';
    const { fixture, element } = await render(OrderCard, { order: sampleOrder() });
    expect(element.querySelector(receipt)).not.toBeNull();
    fixture.componentRef.setInput('order', { ...sampleOrder(), status: 'cancelled' });
    await fixture.whenStable();
    expect(element.querySelector(receipt)).toBeNull();
  });
});
