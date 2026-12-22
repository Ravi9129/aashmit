import { sampleOrder } from '@modules/orders/testing/sample-order';
import { render } from '@shared/testing/render';
import { RecentOrders } from './recent-orders';

describe('RecentOrders', () => {
  it('lists the newest three, or says there are none', async () => {
    localStorage.clear();
    const orders = ['1', '2', '3', '4'].map((id) => sampleOrder({ id }));
    const { fixture, element } = await render(RecentOrders, { orders });
    expect(element.querySelectorAll('app-order-card').length).toBe(3);
    fixture.componentRef.setInput('orders', []);
    await fixture.whenStable();
    expect(element.textContent).toContain('You have not ordered anything yet');
  });
});
