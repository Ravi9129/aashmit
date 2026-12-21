import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ClothingPage } from './clothing-page';

describe('ClothingPage', () => {
  it('shows all clothing, or one category from the address', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ClothingPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h1')?.textContent).toBe('Clothing');
    expect(element.querySelectorAll('app-product-card').length).toBe(12);

    fixture.componentRef.setInput('category', 'hoodies');
    await fixture.whenStable();
    expect(element.querySelector('h1')?.textContent).toBe('Hoodies');
    expect(element.querySelectorAll('app-product-card').length).toBe(2);
  });
});
