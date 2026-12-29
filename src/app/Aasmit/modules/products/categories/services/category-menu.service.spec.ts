import { TestBed } from '@angular/core/testing';
import { SAMPLE_PRODUCTS } from '../../catalog/testing/sample-catalog';
import { ListedProductService } from '../../catalog/services/listed-product.service';
import { CategoryMenuService } from './category-menu.service';
import { CategoryService } from './category.service';

describe('CategoryMenuService', () => {
  it('shows a department once it has products, and groups the rest under More', () => {
    localStorage.clear();
    const service = TestBed.inject(CategoryMenuService);
    const category = TestBed.inject(CategoryService);
    const labels = () => service.navbarMenus().map(({ label }) => label);
    expect(labels()).toEqual(['Clothing', 'Jewellery']);

    category.saveDepartment({ label: 'Home', description: '' });
    category.saveCategory({
      label: 'Lamps',
      department: 'home',
      artwork: SAMPLE_PRODUCTS[0].artwork,
    });
    expect(labels()).toEqual(['Clothing', 'Jewellery']);
    TestBed.inject(ListedProductService).save({
      ...SAMPLE_PRODUCTS[0],
      id: 'lamp',
      department: 'home',
      categorySlug: 'lamps',
    });
    expect(labels()).toEqual(['Clothing', 'Jewellery', 'More']);
    expect(service.navbarMenus()[2].links).toEqual([{ label: 'Home', path: '/category/home' }]);
    expect(service.pictures().get('/category/home')?.slug).toBe('lamps');
  });
});
