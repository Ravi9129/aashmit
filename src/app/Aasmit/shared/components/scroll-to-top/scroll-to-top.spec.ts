import { TestBed } from '@angular/core/testing';
import { ScrollToTop } from './scroll-to-top';

describe('ScrollToTop', () => {
  it('appears only after scrolling down', async () => {
    const fixture = TestBed.createComponent(ScrollToTop);
    await fixture.whenStable();
    const scrollTo = async (top: number) => {
      Object.defineProperty(window, 'scrollY', { value: top, configurable: true });
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
      return fixture.nativeElement.querySelector('button');
    };
    expect(await scrollTo(1200)).not.toBeNull();
    expect(await scrollTo(0)).toBeNull();
  });
});
