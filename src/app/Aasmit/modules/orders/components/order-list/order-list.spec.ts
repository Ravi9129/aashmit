import { fill, render } from '@shared/testing/render';
import { sampleOrder } from '../../testing/sample-order';
import { OrderList } from './order-list';

describe('OrderList', () => {
  it('filters by status', async () => {
    localStorage.clear();
    const { fixture, element } = await render(OrderList, {
      orders: [sampleOrder(), sampleOrder({ id: 'AAS-2', status: 'packed' })],
      basePath: '/master/orders',
    });
    fill(element, 'select', 'packed');
    await fixture.whenStable();
    expect([...element.querySelectorAll('td a')].map((a) => a.textContent)).toEqual(['AAS-2']);
    fill(element, 'input', 'delhi');
    await fixture.whenStable();
    expect(element.querySelector('td')).toBeNull();
    fill(element, 'input', 'pune');
    await fixture.whenStable();
    expect(element.querySelectorAll('td a').length).toBe(1);
  });
});
