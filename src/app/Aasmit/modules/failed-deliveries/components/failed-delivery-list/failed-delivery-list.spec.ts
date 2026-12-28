import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { FailedDeliveryList } from './failed-delivery-list';

describe('FailedDeliveryList', () => {
  it('shows each try', async () => {
    const failedDeliveries = [{ on: '2026-01-01T10:00:00Z', reason: 'Nobody was at home' }];
    const { element } = await render(FailedDeliveryList, {
      order: sampleOrder({ status: 'out-for-delivery', failedDeliveries }),
    });
    expect(element.textContent).toContain('Nobody was at home');
    expect(element.textContent).toContain('We will try again');
  });
});
