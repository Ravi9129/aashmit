import { render } from '@shared/testing/render';
import { Breadcrumb } from './breadcrumb';

describe('Breadcrumb', () => {
  it('links every page above the current one', async () => {
    const { element } = await render(Breadcrumb, {
      parents: [{ label: 'Clothing', path: '/clothing' }],
      current: 'Hoodies',
    });
    expect(element.querySelectorAll('a').length).toBe(2);
    expect(element.querySelector('[aria-current]')?.textContent).toBe('Hoodies');
  });
});
