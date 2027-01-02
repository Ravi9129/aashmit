import { render } from '@shared/testing/render';
import { sampleTeamOrder } from '@modules/orders/testing/sample-team-order';
import { toTeamOrder } from '@modules/orders/utils/to-order';
import { OrderTable } from './order-table';

describe('OrderTable', () => {
  it('links each order to its page', async () => {
    localStorage.clear();
    const { fixture, element } = await render(OrderTable, {
      orders: [toTeamOrder(sampleTeamOrder())],
      basePath: '/seller/orders',
    });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/seller/orders/10000001');
    expect(element.textContent).toContain('₹1,300');
    fixture.componentRef.setInput('orders', []);
    await fixture.whenStable();
    expect(element.textContent).toContain('No orders here');
  });
});
