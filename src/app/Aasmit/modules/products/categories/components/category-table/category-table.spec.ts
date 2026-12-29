import { CATEGORIES } from '../../data/categories.data';
import { clickText, render } from '@shared/testing/render';
import { CategoryTable } from './category-table';

describe('CategoryTable', () => {
  it('tells which category to change', async () => {
    const row = { ...CATEGORIES[0], id: 'hoodies', isActive: true, productCount: 2 };
    const { fixture, element } = await render(CategoryTable, { categories: [row] });
    const sent: unknown[] = [];
    fixture.componentInstance.edited.subscribe((slug) => sent.push(slug));
    fixture.componentInstance.activeChanged.subscribe((change) => sent.push(change));
    clickText(element, 'Edit');
    element.querySelector('input')!.click();
    expect(sent).toEqual(['hoodies', { slug: 'hoodies', isActive: false }]);
  });
});
