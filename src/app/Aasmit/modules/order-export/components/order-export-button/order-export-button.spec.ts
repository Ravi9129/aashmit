import { render } from '@shared/testing/render';
import { OrderExportButton } from './order-export-button';

describe('OrderExportButton', () => {
  it('works only when there are orders', async () => {
    const { fixture, element } = await render(OrderExportButton, {
      scope: 'own',
      filter: {},
      isEmpty: true,
    });
    expect(element.querySelector('button')!.disabled).toBe(true);
    fixture.componentRef.setInput('isEmpty', false);
    await fixture.whenStable();
    expect(element.querySelector('button')!.disabled).toBe(false);
  });
});
