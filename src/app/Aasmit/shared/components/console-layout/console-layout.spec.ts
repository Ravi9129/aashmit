import { clickText, fill, render } from '../../testing/render';
import { ConsoleLayout } from './console-layout';

describe('ConsoleLayout', () => {
  it('finds a page in a long menu, with its group', async () => {
    const links = Array.from({ length: 20 }, (_, index) => ({
      icon: 'box' as const,
      label: `Page ${index}`,
      path: `/master/${index}`,
      group: index < 10 ? 'Sales' : 'Money',
    }));
    const { fixture, element } = await render(ConsoleLayout, {
      area: 'Master',
      accountName: 'M',
      links,
    });
    expect(element.querySelectorAll('.group').length).toBe(2);
    fill(element, 'input', 'page 12');
    await fixture.whenStable();
    expect(element.querySelectorAll('nav a').length).toBe(1);
    expect(element.querySelector('.group')?.textContent).toBe('Money');
  });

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
