import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StoreLogoService } from '@shared/services/store-logo.service';
import { BrandLogo } from './brand-logo';

describe('BrandLogo', () => {
  it('links to the home page', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(BrandLogo);
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('href')).toBe('/');
    expect(link.getAttribute('aria-label')).toBe('Aasmit home');
    expect(fixture.nativeElement.querySelector('img').getAttribute('src')).toBe(
      'images/aasmit-logo.svg',
    );

    TestBed.inject(StoreLogoService).logo.set({ url: 'data:,own', lightUrl: '', tagline: '' });
    fixture.componentRef.setInput('light', true);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('img.plate').src).toBe('data:,own');
  });
});
