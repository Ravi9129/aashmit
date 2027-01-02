import { CATEGORIES } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { CategoryLinks } from './category-links';

describe('CategoryLinks', () => {
  it('links each category to its own list', async () => {
    const { element } = await render(CategoryLinks, { categories: CATEGORIES });
    const paths = [...element.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(paths).toContain('/category/clothing/hoodies');
    expect(paths).toContain('/category/jewellery/rings');
  });
});
