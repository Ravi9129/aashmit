import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { BrandService } from '@modules/brands/services/brand.service';
import { CategoryService } from '@modules/products/categories/services/category.service';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  let service: CatalogService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(CatalogService);
  });

  it('joins every department with unique ids', () => {
    const departments = new Set(service.products().map((product) => product.department));
    expect([...departments]).toEqual(['clothing', 'jewellery']);
    const ids = service.products().map((product) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the requested order and skips unknown ids', () => {
    const products = service.productsByIds(['blue-stone-ring', 'gone', 'heavyweight-tee']);
    expect(products.map((product) => product.id)).toEqual(['blue-stone-ring', 'heavyweight-tee']);
  });

  it('lists the biggest discounts first', () => {
    const ids = service.topDeals(2).map((product) => product.id);
    expect(ids).toEqual(['zip-travel-hoodie', 'heavyweight-tee']);
  });

  it('shows another brand only while the master settings, seller and brand all allow it', () => {
    const settings = TestBed.inject(MarketplaceSettingsService);
    const isShown = () => service.productsByBrand('meera').length === 1;
    expect(isShown()).toBe(false);
    settings.update({ sellersAllowed: true });
    expect(isShown()).toBe(false);
    settings.update({ otherBrandsAllowed: true });
    expect(isShown()).toBe(true);

    TestBed.inject(BrandService).setActive('meera', false);
    expect(isShown()).toBe(false);
    TestBed.inject(BrandService).setActive('meera', true);
    TestBed.inject(SellerAccountService).setStatus('meera-crafts', 'suspended');
    expect(isShown()).toBe(false);
  });

  it('hides products of a category or department that is off', () => {
    const category = TestBed.inject(CategoryService);
    const isShown = () => !!service.productById('blue-stone-ring');
    category.setCategoryActive('rings', false);
    expect(isShown()).toBe(false);
    category.setCategoryActive('rings', true);
    expect(isShown()).toBe(true);
    category.setDepartmentActive('jewellery', false);
    expect(isShown()).toBe(false);
    expect(service.filledCategories().some(({ slug }) => slug === 'rings')).toBe(false);
  });

  it('puts the same category first in related products', () => {
    const hoodie = service.productById('zip-travel-hoodie')!;
    const related = service.relatedProducts(hoodie, 3);
    expect(related[0].id).toBe('brushed-fleece-hoodie');
    expect(related.every((product) => product.department === 'clothing')).toBe(true);
  });
});
