import { render } from '@shared/testing/render';
import { FreeDeliveryBar } from './free-delivery-bar';

describe('FreeDeliveryBar', () => {
  it('counts down to free delivery', async () => {
    const { fixture, element } = await render(FreeDeliveryBar, { subtotal: 400, freeFrom: 1000 });
    expect(element.textContent).toContain('₹600');
    fixture.componentRef.setInput('subtotal', 1000);
    await fixture.whenStable();
    expect(element.textContent).toContain('Your order has free shipping');
  });
});
