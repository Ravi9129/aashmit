import { clickText, render } from '../../testing/render';
import { ConsoleLayout } from './console-layout';

describe('ConsoleLayout', () => {
  it('shows the menu and signs out', async () => {
    const { fixture, element } = await render(ConsoleLayout, {
      area: 'Seller',
      accountName: 'Meera',
      links: [{ icon: 'box', label: 'Orders', path: '/seller/orders' }],
    });
    let count = 0;
    fixture.componentInstance.signedOut.subscribe(() => count++);
    clickText(element, 'Sign out');
    expect(count).toBe(1);
    expect(element.querySelector('nav a')?.getAttribute('href')).toBe('/seller/orders');
  });
});
