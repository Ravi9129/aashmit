import { TestBed } from '@angular/core/testing';
import { JewelleryService } from './jewellery.service';

describe('JewelleryService', () => {
  it('has at least one product in every category', () => {
    const { categories, products } = TestBed.inject(JewelleryService);
    const used = new Set(products().map((product) => product.categorySlug));
    expect(categories().filter((category) => !used.has(category.slug))).toEqual([]);
  });
});
