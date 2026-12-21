import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JewelleryPage } from './jewellery-page';

describe('JewelleryPage', () => {
  it('shows only jewellery and its own categories', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(JewelleryPage);
    fixture.componentRef.setInput('sort', 'price-low');
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelectorAll('app-product-card').length).toBe(4);
    expect(element.querySelector('h3')?.textContent).toBe('Blue Stone Ring');
    const labels = [...element.querySelectorAll('.categories a')].map((a) => a.textContent?.trim());
    expect(labels).toEqual(['Necklaces', 'Earrings', 'Rings', 'Bangles']);
  });
});
