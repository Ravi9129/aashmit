import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { OrderExportButton } from './order-export-button';

describe('OrderExportButton', () => {
  it('works only when there are orders', async () => {
    const { fixture, element } = await render(OrderExportButton, { orders: [] });
    expect(element.querySelector('button')!.disabled).toBe(true);
    fixture.componentRef.setInput('orders', [sampleOrder()]);
    await fixture.whenStable();
    expect(element.querySelector('button')!.disabled).toBe(false);
  });
});
