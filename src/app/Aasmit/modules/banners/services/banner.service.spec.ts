import { TestBed } from '@angular/core/testing';
import { BannerService } from './banner.service';

describe('BannerService', () => {
  it('adds a banner with readable text and hides others', () => {
    localStorage.clear();
    const service = TestBed.inject(BannerService);
    const draft = { heading: 'H', text: 'T', actionLabel: 'A', path: '/clothing', artworks: [] };
    service.add({ ...draft, background: '#101010' });
    service.add({ ...draft, background: '#f8f8f8' });
    const [dark, light] = service.banners().slice(-2);
    expect(dark.textColor).not.toBe(light.textColor);
    const count = service.activeBanners().length;
    service.setActive(dark.id, false);
    service.remove(light.id);
    expect(service.activeBanners().length).toBe(count - 2);
  });
});
