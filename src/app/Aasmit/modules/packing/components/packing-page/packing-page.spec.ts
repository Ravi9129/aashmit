import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { sampleTeamOrder } from '@modules/orders/testing/sample-team-order';
import { PackingPage } from './packing-page';

describe('PackingPage', () => {
  it('shows new orders, orders to pack and the shelf list', async () => {
    fakeApi()
      .on('GET /seller/orders', { items: [sampleTeamOrder()], total: 1 })
      .on('GET /seller/orders/pick-list', [
        {
          productVariantId: 101,
          name: 'Blue Stone Ring',
          color: 'Silver',
          size: 'M',
          quantity: 3,
          orderNumbers: ['10000001'],
        },
      ]);
    const { element } = await render(PackingPage);
    expect(element.textContent).toContain('10000001');
    expect(element.textContent).toContain('Silver, M');
    const asked = fakeApi()
      .requests.map(({ query }) => query)
      .join(' ');
    expect(asked).toContain('status=placed');
    expect(asked).toContain('status=confirmed');
  });
});
