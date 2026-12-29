import { TestBed } from '@angular/core/testing';
import { CATEGORIES } from '../data/categories.data';
import { CategoryService } from './category.service';

const ARTWORK = CATEGORIES[0].artwork;

describe('CategoryService', () => {
  let service: CategoryService;
  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(CategoryService);
  });

  it('adds departments and categories without code', () => {
    expect(service.saveDepartment({ label: 'Home & Kitchen', description: '' })).toBeNull();
    expect(service.departmentBySlug('home-kitchen')?.label).toBe('Home & Kitchen');
    const draft = { label: 'Lamps', department: 'home-kitchen', artwork: ARTWORK };
    expect(service.saveCategory(draft)).toBeNull();
    expect(service.saveCategory(draft)).toContain('already');
    expect(service.saveCategory({ ...draft, label: '***' })).toContain('English');
    expect(service.categoryBySlug('lamps')?.department).toBe('home-kitchen');
  });

  it('allows the same name in two departments', () => {
    service.saveCategory({ label: 'Rings', department: 'clothing', artwork: ARTWORK });
    expect(service.categoryBySlug('clothing-rings')?.label).toBe('Rings');
    expect(service.categoryBySlug('rings')?.department).toBe('jewellery');
  });

  it('keeps the address when a name changes', () => {
    service.saveCategory({ ...CATEGORIES[0], label: 'Warm hoodies' });
    expect(service.categoryBySlug('hoodies')?.label).toBe('Warm hoodies');
    expect(service.allCategories().length).toBe(CATEGORIES.length);
  });

  it('turns off a whole department, and has size tables only where they help', () => {
    expect(service.sizeGuideOf({ categorySlug: 'chinos' })?.columns).toContain('Waist');
    expect(service.sizeGuideOf({ categorySlug: 'rings' })).toBeUndefined();
    service.setDepartmentActive('clothing', false);
    expect(service.categories().every(({ department }) => department === 'jewellery')).toBe(true);
  });
});
