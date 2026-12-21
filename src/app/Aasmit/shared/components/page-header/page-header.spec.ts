import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageHeader } from './page-header';

describe('PageHeader', () => {
  it('shows the path to the page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PageHeader);
    fixture.componentRef.setInput('heading', 'Hoodies');
    fixture.componentRef.setInput('parents', [{ label: 'Clothing', path: '/clothing' }]);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h1')?.textContent).toBe('Hoodies');
    const items = [...element.querySelectorAll('li')].map((item) => item.textContent?.trim());
    expect(items).toEqual(['Home', 'Clothing', 'Hoodies']);
    expect(element.querySelector('[aria-current="page"]')?.textContent).toBe('Hoodies');
  });
});
