import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { sampleTeamOrder } from '@modules/orders/testing/sample-team-order';
import { ShippingLabelPage } from './shipping-label-page';

describe('ShippingLabelPage', () => {
  it('prints the address, the sender and the cash to collect', async () => {
    fakeApi().on('GET /seller/orders/10000001', sampleTeamOrder());
    const inputs = { orderId: '10000001', scope: 'own', basePath: '/seller/orders' };
    const { element } = await render(ShippingLabelPage, inputs);
    expect(element.textContent).toContain('Test Shopper');
    expect(element.textContent).toContain('12 Store Road, Pune');
    expect(element.textContent).toContain('1,300');
  });
});
