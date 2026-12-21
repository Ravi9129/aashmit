import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WishlistService } from '@modules/dashboard/services/wishlist.service';
import { DashboardPage } from './dashboard-page';

describe('DashboardPage', () => {
  it('links to the product dashboard and shows saved products', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(DashboardPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('a.button')?.getAttribute('href')).toBe('/products');
    expect(element.textContent).toContain('Nothing saved yet');

    TestBed.inject(WishlistService).toggle('blue-stone-ring');
    await fixture.whenStable();
    expect(element.querySelector('app-saved-products h3')?.textContent).toBe('Blue Stone Ring');
  });
});
