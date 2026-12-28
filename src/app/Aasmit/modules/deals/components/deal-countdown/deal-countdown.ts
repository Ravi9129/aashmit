import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';

/** Time left in a deal. It starts counting in the browser. */
@Component({
  selector: 'app-deal-countdown',
  templateUrl: './deal-countdown.html',
  styleUrl: './deal-countdown.css',
})
export class DealCountdown {
  readonly endsOn = input.required<string>();
  private readonly now = signal<number | null>(null);

  protected readonly timeLeft = computed(() => {
    const now = this.now();
    if (now === null) return '';
    const seconds = Math.max(Math.floor((Date.parse(this.endsOn()) - now) / 1000), 0);
    const days = Math.floor(seconds / 86_400);
    const hours = Math.floor((seconds % 86_400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return days
      ? `${days}d ${hours}h ${minutes}m`
      : `${hours}h ${minutes}m ${String(seconds % 60).padStart(2, '0')}s`;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.now.set(Date.now());
      const timer = setInterval(() => this.now.set(Date.now()), 1000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
