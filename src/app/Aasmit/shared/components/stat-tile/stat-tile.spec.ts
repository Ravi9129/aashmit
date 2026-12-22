import { render } from '@shared/testing/render';
import { StatTile } from './stat-tile';

describe('StatTile', () => {
  it('links the number to its page', async () => {
    const { element } = await render(StatTile, { label: 'New orders', value: 4, path: '/orders' });
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/orders');
    expect(element.textContent).toContain('4');
  });
});
