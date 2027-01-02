import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { BudgetLinks } from './budget-links';

describe('BudgetLinks', () => {
  it('links only to filters with products', async () => {
    const facet = (value: string, productCount: number) => ({ value, label: value, productCount });
    fakeApi().on('GET /store/products/filters', {
      prices: [facet('501-1000', 4), facet('5001-', 0)],
      discounts: [facet('25', 2)],
    });
    const { element } = await render(BudgetLinks);
    const links = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    expect(links).toEqual(['/products?price=501-1000', '/products?discount=25']);
  });
});
