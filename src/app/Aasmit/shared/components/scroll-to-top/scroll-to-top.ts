import { Component, signal } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-scroll-to-top',
  imports: [Icon],
  templateUrl: './scroll-to-top.html',
  styleUrl: './scroll-to-top.css',
  host: { '(window:scroll)': 'updateVisibility()' },
})
export class ScrollToTop {
  protected readonly isVisible = signal(false);

  protected updateVisibility(): void {
    this.isVisible.set(window.scrollY > 900);
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
