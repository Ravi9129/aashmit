import { render } from '@shared/testing/render';
import { CategoryListPage } from './category-list-page';

describe('CategoryListPage', () => {
  it('links to departments and categories', async () => {
    localStorage.clear();
    const { element } = await render(CategoryListPage);
    const paths = [...element.querySelectorAll('section a')].map((a) => a.getAttribute('href'));
    expect(paths).toContain('/category/clothing');
    expect(paths).toContain('/category/jewellery/rings');
  });
});
