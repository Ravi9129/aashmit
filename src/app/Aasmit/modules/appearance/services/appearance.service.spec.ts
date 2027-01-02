import { TestBed } from '@angular/core/testing';
import { StoreLogoService } from '@shared/services/store-logo.service';
import { THEMES } from '../data/themes.data';
import { AppearanceService } from './appearance.service';

describe('AppearanceService', () => {
  it('changes the page and keeps the style for the next visit', () => {
    localStorage.clear();
    const service = TestBed.inject(AppearanceService);
    const { style } = document.documentElement;
    service.apply();
    TestBed.tick();
    expect(style.cssText).toBe('');
    service.update({
      colors: THEMES[1].colors,
      fontPairId: 'figtree',
      textSize: 'large',
      logoUrl: 'data:,logo',
    });
    TestBed.tick();
    expect(style.getPropertyValue('--color-brand')).toBe('#0f5a43');
    expect(style.getPropertyValue('--font-heading')).toContain('Figtree');
    expect(style.fontSize).toBe('112.5%');
    expect(JSON.parse(localStorage['aasmit.appearance-style'])).toContain('#0f5a43');
    expect(TestBed.inject(StoreLogoService).logo().url).toBe('data:,logo');
    style.cssText = '';
  });
});
