import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { CategoryPage } from './category-page';

describe('CategoryPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows a department, or one category from the address', async () => {
    const { fixture, element } = await render(CategoryPage, { department: 'clothing' });
    expect(element.querySelector('h1')?.textContent).toBe('Clothing');
    expect(element.querySelectorAll('app-product-card').length).toBe(12);
    fixture.componentRef.setInput('category', 'hoodies');
    await fixture.whenStable();
    expect(element.querySelector('h1')?.textContent).toBe('Hoodies');
    expect(element.querySelectorAll('app-product-card').length).toBe(2);
  });

  it('shows only the categories of its department', async () => {
    const { element } = await render(CategoryPage, { department: 'jewellery', sort: 'price-low' });
    expect(fakeApi().requests.some(({ query }) => query.includes('sort=price-low'))).toBe(true);
    const labels = [...element.querySelectorAll('.categories a')].map((a) => a.textContent?.trim());
    expect(labels).toEqual(['Necklaces', 'Earrings', 'Rings', 'Bangles']);
  });

  it('helps when the category does not belong to the department', async () => {
    const inputs = { department: 'jewellery', category: 'hoodies' };
    const { element } = await render(CategoryPage, inputs);
    expect(element.querySelector('h1')?.textContent).toBe('Category not found');
    expect(element.querySelector('a[href="/categories"]')).not.toBeNull();
  });
});
