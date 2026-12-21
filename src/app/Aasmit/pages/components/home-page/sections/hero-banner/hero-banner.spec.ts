import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HERO_SLIDES } from '@pages/data/home.data';
import { HeroBanner } from './hero-banner';

describe('HeroBanner', () => {
  const render = async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(HeroBanner);
    fixture.componentRef.setInput('slides', HERO_SLIDES);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const activeHeading = () => element.querySelector('.slide.active h2')?.textContent;
    return { fixture, element, activeHeading };
  };

  afterEach(() => vi.useRealTimers());

  it('shows the chosen slide, hides the rest from focus and stops rotating', async () => {
    const { fixture, element, activeHeading } = await render();
    expect(activeHeading()).toBe(HERO_SLIDES[0].heading);
    element.querySelectorAll<HTMLButtonElement>('.tab')[1].click();
    await fixture.whenStable();
    expect(activeHeading()).toBe(HERO_SLIDES[1].heading);
    expect(element.querySelectorAll('.slide[inert]').length).toBe(HERO_SLIDES.length - 1);
    expect(element.querySelector('[aria-label="Play slides"]')).not.toBeNull();
  });

  it('moves on by itself until paused', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const { fixture, element, activeHeading } = await render();
    vi.advanceTimersByTime(6000);
    await fixture.whenStable();
    expect(activeHeading()).toBe(HERO_SLIDES[1].heading);
    element.querySelector<HTMLButtonElement>('[aria-label="Pause slides"]')!.click();
    vi.advanceTimersByTime(12000);
    await fixture.whenStable();
    expect(activeHeading()).toBe(HERO_SLIDES[1].heading);
  });
});
