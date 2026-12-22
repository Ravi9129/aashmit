import { render } from '@shared/testing/render';
import { ConsolePage } from './console-page';

describe('ConsolePage', () => {
  it('shows the heading', async () => {
    const { element } = await render(ConsolePage, { heading: 'Orders', description: 'All.' });
    expect(element.querySelector('h1')?.textContent).toBe('Orders');
    expect(element.querySelector('p')?.textContent).toBe('All.');
  });
});
