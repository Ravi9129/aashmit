import { render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { OrderTable } from './order-table';

describe('OrderTable', () => {
  it('links each order to its page', async () => {
    localStorage.clear();
    const { fixture, element } = await render(OrderTable, {
      orders: [sampleOrder()],
      basePath: '/seller/orders',
    });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/seller/orders/AAS-TEST');
    expect(element.textContent).toContain('₹1,300');
    fixture.componentRef.setInput('orders', []);
    await fixture.whenStable();
    expect(element.textContent).toContain('No orders here');
  });
});
