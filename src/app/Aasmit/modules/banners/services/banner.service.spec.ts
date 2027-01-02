import { TestBed } from '@angular/core/testing';
import { BannerService } from './banner.service';

describe('BannerService', () => {
  it('adds a banner with readable text and hides others', () => {
    localStorage.clear();
    const service = TestBed.inject(BannerService);
    const draft = { heading: 'H', text: 'T', actionLabel: 'A', path: '/products', artworks: [] };
    service.add({ ...draft, background: '#101010' });
    service.add({ ...draft, background: '#f8f8f8' });
    const [dark, light] = service.banners().slice(-2);
    expect(dark.textColor).not.toBe(light.textColor);
    service.change(dark.id, { ...draft, heading: 'New', background: '#f0f0f0' });
    expect(service.banners().at(-2)).toMatchObject({ heading: 'New', textColor: light.textColor });
    const [first] = service.banners();
    service.change(first.id, { ...first, heading: 'Words only' });
    expect(service.banners()[0].followsTheme).toBe(true);
    service.change(first.id, { ...first, background: '#123456' });
    expect(service.banners()[0].followsTheme).toBe(false);
    const count = service.activeBanners().length;
    service.setActive(dark.id, false);
    service.remove(light.id);
    expect(service.activeBanners().length).toBe(count - 2);
  });
});
