import { clickText, fill, render } from '@shared/testing/render';
import { CategoriesPage } from './categories-page';

describe('CategoriesPage', () => {
  it('adds a department and a category, and finds it', async () => {
    localStorage.clear();
    const { fixture, element } = await render(CategoriesPage);
    fill(element, 'app-department-editor input', 'Home');
    clickText(element, 'Save department');
    await fixture.whenStable();
    fill(element, 'app-category-editor input', 'Lamps');
    fill(element, 'app-category-editor select', 'home');
    clickText(element, 'Save category');
    await fixture.whenStable();
    fill(element, 'input[type=search]', 'lamp');
    await fixture.whenStable();
    expect(element.querySelectorAll('section').length).toBe(1);
    expect(element.querySelector('section')?.textContent).toContain('Lamps');
    expect(element.querySelector<HTMLInputElement>('app-category-editor input')?.value).toBe('');
  });

  it('says when a category is already there', async () => {
    localStorage.clear();
    const { fixture, element } = await render(CategoriesPage);
    fill(element, 'app-category-editor input', 'Rings');
    fill(element, 'app-category-editor select', 'jewellery');
    clickText(element, 'Save category');
    await fixture.whenStable();
    expect(element.querySelector('[role=alert]')?.textContent).toContain('already');
  });
});
