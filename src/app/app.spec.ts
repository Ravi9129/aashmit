import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CartService } from '@modules/dashboard/services/cart.service';
import { App } from './app';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    stubDialog();
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] });
  });

  it('wraps every page in the navbar and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('app-navbar')).not.toBeNull();
    expect(element.querySelector('main router-outlet')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
  });

  it('restores the saved bag', async () => {
    localStorage.setItem('aasmit.cart', '[{"productId":"blue-stone-ring","quantity":2}]');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(TestBed.inject(CartService).count()).toBe(2);
  });
});
