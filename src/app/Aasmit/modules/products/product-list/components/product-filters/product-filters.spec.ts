import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Category } from '@shared/models/product.model';
import { CATEGORIES } from '@modules/products/catalog/testing/sample-catalog';
import { ProductFilters } from './product-filters';

describe('ProductFilters', () => {
  const render = async (categories: Category[] = []) => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
    const fixture = TestBed.createComponent(ProductFilters);
    fixture.componentRef.setInput('categories', categories);
    fixture.componentRef.setInput('count', 0);
    fixture.componentRef.setInput('sort', 'featured');
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  };

  it('links each category to its own list', async () => {
    const { element } = await render(CATEGORIES);
    const paths = [...element.querySelectorAll('.categories a')].map((a) => a.getAttribute('href'));
    expect(paths).toContain('/category/clothing/hoodies');
    expect(paths).toContain('/category/jewellery/rings');
  });

  it('keeps the chosen sort in the address', async () => {
    const { fixture, element } = await render();
    const select = element.querySelector('select')!;
    select.value = 'price-low';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/?sort=price-low');
  });
});
