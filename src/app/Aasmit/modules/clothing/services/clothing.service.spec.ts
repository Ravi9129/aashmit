import { TestBed } from '@angular/core/testing';
import { ClothingService } from './clothing.service';

describe('ClothingService', () => {
  it('has at least one product in every category', () => {
    const { categories, products } = TestBed.inject(ClothingService);
    const used = new Set(products().map((product) => product.categorySlug));
    expect(categories().filter((category) => !used.has(category.slug))).toEqual([]);
  });
});
