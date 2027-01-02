import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { CategoriesPage } from './categories-page';

describe('CategoriesPage', () => {
  const artwork = { kind: 'ring', color: '#cccccc', trim: '#ffffff', backdrop: '#eeeeee' };
  const category = { departmentId: 1, imageUrl: null, artwork, sizeGuide: null, isActive: true };
  const categories = [
    { ...category, categoryId: 1, slug: 'lamps', label: 'Lamps' },
    { ...category, categoryId: 2, slug: 'rugs', label: 'Rugs' },
  ];

  beforeEach(() => {
    fakeApi()
      .on('GET /master/departments', [
        { departmentId: 1, slug: 'home', label: 'Home', description: '', isActive: true },
      ])
      .on('GET /master/categories', categories);
  });

  it('adds a category, and finds one', async () => {
    fakeApi().on('POST /master/categories');
    const { fixture, element } = await render(CategoriesPage);
    fill(element, 'app-category-editor input', ' Vases ');
    fill(element, 'app-category-editor select', '1');
    clickText(element, 'Save category');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/categories')[0]).toMatchObject({
      label: 'Vases',
      departmentId: 1,
      isActive: true,
    });
    expect(element.querySelector<HTMLInputElement>('app-category-editor input')?.value).toBe('');
    fill(element, 'input[type=search]', 'lamp');
    await fixture.whenStable();
    expect(element.querySelector('section')?.textContent).toContain('Lamps');
    expect(element.querySelector('section')?.textContent).not.toContain('Rugs');
  });

  it('says when a category is already there', async () => {
    fakeApi().on('POST /master/categories', refuse(409, 'This category is already there.'));
    const { fixture, element } = await render(CategoriesPage);
    fill(element, 'app-category-editor input', 'Rugs');
    fill(element, 'app-category-editor select', '1');
    clickText(element, 'Save category');
    await fixture.whenStable();
    expect(element.textContent).toContain('This category is already there.');
  });
});
