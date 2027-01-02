import { fakeApi, refuse } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { sampleTeamOrder } from '../../testing/sample-team-order';
import { TeamOrderPage } from './team-order-page';

describe('TeamOrderPage', () => {
  const inputs = { orderId: '10000001', scope: 'all', basePath: '/master/orders' };

  it('shows the order', async () => {
    fakeApi().on('GET /master/orders/10000001', sampleTeamOrder());
    const { element } = await render(TeamOrderPage, inputs);
    expect(element.textContent).toContain('Blue Stone Ring');
    expect(element.textContent).toContain('Confirm order');
  });

  it('says when it is not found', async () => {
    fakeApi().on('GET /master/orders/10000001', refuse(404, 'There is no such order.'));
    const { element } = await render(TeamOrderPage, inputs);
    expect(element.textContent).toContain('Order not found');
  });
});
