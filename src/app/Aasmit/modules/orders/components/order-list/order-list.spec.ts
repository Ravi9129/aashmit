import { fakeApi } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { sampleTeamOrder } from '../../testing/sample-team-order';
import { OrderList } from './order-list';

describe('OrderList', () => {
  it('asks the API for a status and words', async () => {
    fakeApi().on('GET /seller/orders', { items: [sampleTeamOrder()], total: 1 });
    const { fixture, element } = await render(OrderList, {
      scope: 'own',
      basePath: '/seller/orders',
    });
    expect([...element.querySelectorAll('td a')].map((a) => a.textContent)).toEqual(['10000001']);
    fill(element, 'select', 'packed');
    fill(element, 'input', ' pune ');
    await fixture.whenStable();
    const { query } = fakeApi().requests.at(-1)!;
    expect(query).toContain('words=pune');
    expect(query).toContain('status=packed');
  });
});
