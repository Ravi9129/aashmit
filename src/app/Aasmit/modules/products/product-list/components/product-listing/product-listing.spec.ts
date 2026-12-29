import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CATEGORIES, SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductListing } from './product-listing';

describe('ProductListing', () => {
  const render = async (inputs: Record<string, string>) => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductListing);
    const base = {
      heading: 'All',
      description: '',
      products: SAMPLE_PRODUCTS,
      categories: CATEGORIES,
    };
    for (const [name, value] of Object.entries({ ...base, ...inputs })) {
      fixture.componentRef.setInput(name, value);
    }
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  };

  it('falls back to the featured order for an unknown sort', async () => {
    const element = await render({ sort: 'nonsense' });
    expect(element.querySelector('h3')?.textContent).toBe(SAMPLE_PRODUCTS[0].name);
  });

  it('explains an empty result', async () => {
    const element = await render({ query: 'umbrella' });
    expect(element.textContent).toContain('0 products');
    expect(element.textContent).toContain('No products found');
  });

  it('handles a category that does not exist', async () => {
    const element = await render({ categorySlug: 'hats' });
    expect(element.querySelector('h1')?.textContent).toBe('All');
    expect(element.textContent).toContain('No products found');
  });
});
