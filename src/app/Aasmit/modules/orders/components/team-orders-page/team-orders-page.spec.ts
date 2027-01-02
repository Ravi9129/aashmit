import { fakeApi, refuse } from '@shared/testing/fake-api';
import { fill, render } from '@shared/testing/render';
import { sampleTeamOrder } from '../../testing/sample-team-order';
import { TeamOrdersPage } from './team-orders-page';

describe('TeamOrdersPage', () => {
  const inputs = { heading: 'Orders', scope: 'own', basePath: '/seller/orders' };

  it('lists the orders and asks the API to search', async () => {
    fakeApi().on('GET /seller/orders', { items: [sampleTeamOrder()], total: 1 });
    const { fixture, element } = await render(TeamOrdersPage, inputs);
    expect(element.querySelector('a[href="/seller/orders/10000001"]')).not.toBeNull();
    expect(element.textContent).toContain('1,300');
    fill(element, 'input[type=search]', ' 98765 ');
    await fixture.whenStable();
    expect(fakeApi().requests.at(-1)?.query).toContain('words=98765');
  });

  it('shows why the list did not load', async () => {
    fakeApi().on('GET /seller/orders', refuse(403, 'Your store is stopped.'));
    const { element } = await render(TeamOrdersPage, inputs);
    expect(element.querySelector('[role=alert]')?.textContent).toContain('Your store is stopped.');
  });
});
