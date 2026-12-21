import { TestBed } from '@angular/core/testing';
import { CatalogService } from '@modules/dashboard/services/catalog.service';
import { PageContentService } from './page-content.service';

describe('PageContentService', () => {
  it('links only to categories and products that exist', () => {
    const content = TestBed.inject(PageContentService);
    const catalog = TestBed.inject(CatalogService);
    const known = new Set([
      '/products',
      '/clothing',
      '/jewellery',
      ...catalog.categories().map((category) => `/${category.department}/${category.slug}`),
    ]);
    const links = [...content.heroSlides(), ...content.offers(), ...content.moods()];
    expect(links.filter((link) => !known.has(link.path))).toEqual([]);
    const lookIds = content.fullLook().productIds;
    expect(catalog.productsByIds(lookIds).length).toBe(lookIds.length);
  });
});
