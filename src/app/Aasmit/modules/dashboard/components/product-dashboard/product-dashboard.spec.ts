import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SAMPLE_PRODUCTS } from '../../testing/sample-catalog';
import { ProductDashboard } from './product-dashboard';

describe('ProductDashboard', () => {
  it('shows the whole store, then search results', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductDashboard);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('app-product-card').length).toBe(SAMPLE_PRODUCTS.length);

    fixture.componentRef.setInput('q', 'earrings');
    await fixture.whenStable();
    expect(element.querySelector('h1')?.textContent).toBe('Results for “earrings”');
    expect(element.querySelectorAll('app-product-card').length).toBe(1);
  });
});
