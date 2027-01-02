import { render } from '@shared/testing/render';
import { BudgetLinks } from './budget-links';

describe('BudgetLinks', () => {
  it('opens the product list with the filter', async () => {
    localStorage.clear();
    const { element } = await render(BudgetLinks);
    const links = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(links).toContain('/products?price=501-1000');
    expect(links).toContain('/products?discount=25');
  });
});
