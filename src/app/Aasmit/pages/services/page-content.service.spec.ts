import { TestBed } from '@angular/core/testing';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { categoryPath, departmentPath } from '@modules/products/categories/utils/category-path';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { PageContentService } from './page-content.service';

describe('PageContentService', () => {
  it('links only to categories and products that exist', () => {
    const content = TestBed.inject(PageContentService);
    const catalog = TestBed.inject(CatalogService);
    const known = new Set([
      '/products',
      ...catalog
        .categories()
        .flatMap((category) => [departmentPath(category.department), categoryPath(category)]),
    ]);
    const links = [...content.heroSlides(), ...content.offers(), ...content.moods()];
    expect(links.filter((link) => !known.has(link.path))).toEqual([]);
    const lookIds = content.fullLook().productIds;
    expect(catalog.productsByIds(lookIds).length).toBe(lookIds.length);
  });

  it('leaves out links to a department that is off', () => {
    localStorage.clear();
    const content = TestBed.inject(PageContentService);
    TestBed.inject(CategoryService).setDepartmentActive('jewellery', false);
    const links = [
      ...content.heroSlides(),
      ...content.offers(),
      ...content.moods(),
      ...content.shopPanels(),
    ].map(({ path }) => path);
    expect(links).toContain('/category/clothing/jackets');
    expect(links.filter((path) => path.includes('jewellery'))).toEqual([]);
  });
});
