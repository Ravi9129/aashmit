import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSlide } from '@pages/models/home-content.model';
import { Icon } from '@shared/components/icon/icon';
import { ProductArtwork } from '@modules/products/product-cards/components/product-artwork/product-artwork';

const SLIDE_DURATION_MS = 6000;

@Component({
  selector: 'app-hero-banner',
  imports: [Icon, ProductArtwork, RouterLink],
  templateUrl: './hero-banner.html',
  styleUrl: './hero-banner.css',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
  },
})
export class HeroBanner {
  readonly slides = input.required<readonly HeroSlide[]>();

  /** Starts again when the list of slides changes. */
  protected readonly activeIndex = linkedSignal({ source: this.slides, computation: () => 0 });
  protected readonly isPaused = signal(false);
  protected readonly isHovered = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    // Browser only: a running timer would keep the server render waiting.
    afterNextRender(() => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) this.isPaused.set(true);
      const timer = setInterval(() => {
        if (!this.isPaused() && !this.isHovered()) {
          this.activeIndex.update((index) => (index + 1) % this.slides().length);
        }
      }, SLIDE_DURATION_MS);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected colorOf({ background, followsTheme }: HeroSlide): string {
    return followsTheme ? 'var(--color-banner)' : background;
  }

  /** Choosing a slide also stops the rotation so it does not move away while reading. */
  protected show(index: number): void {
    this.activeIndex.set(index);
    this.isPaused.set(true);
  }
}
