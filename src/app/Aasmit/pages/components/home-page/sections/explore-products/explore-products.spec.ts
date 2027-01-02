import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ExploreProducts } from './explore-products';

describe('ExploreProducts', () => {
  it('filters by category and goes back to all', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ExploreProducts);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const count = () => element.querySelectorAll('app-product-card').length;
    const press = async (label: string) => {
      const buttons = [...element.querySelectorAll<HTMLButtonElement>('.filters button')];
      buttons.find((button) => button.textContent?.trim() === label)!.click();
      await fixture.whenStable();
    };
    expect(count()).toBe(SAMPLE_PRODUCTS.length);
    await press('Hoodies');
    expect(count()).toBe(2);
    await press('All');
    expect(count()).toBe(SAMPLE_PRODUCTS.length);
  });
});
