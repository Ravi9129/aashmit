import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { Icon } from '@shared/components/icon/icon';
import { ProductArtwork } from '@shared/models/product.model';
import { DrawingSpin } from '../drawing-spin/drawing-spin';
import { PhotoSpin } from '../photo-spin/photo-spin';

/** Degrees for each pixel of a drag, for each arrow key and for each second on its own. */
const DRAG_STEP = 0.7;
const KEY_STEP = 15;
const TURN_SPEED = 50;

/** Turn a product by dragging, with the arrow keys, or let it turn on its own. */
@Component({
  selector: 'app-spin-viewer',
  imports: [DrawingSpin, Icon, PhotoSpin],
  templateUrl: './spin-viewer.html',
  styleUrl: './spin-viewer.css',
})
export class SpinViewer {
  readonly artwork = input.required<ProductArtwork>();
  readonly name = input.required<string>();
  /** Photos taken around the product, in order. Without them the drawing turns. */
  readonly imageUrls = input<string[]>([]);

  protected readonly angle = signal(0);
  protected readonly shownAngle = computed(() => Math.round(this.angle()) % 360);
  protected readonly isTurning = signal(false);
  private dragX: number | null = null;
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      if (!matchMedia?.('(prefers-reduced-motion: reduce)').matches) this.start();
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  protected toggleTurning(): void {
    if (this.isTurning()) this.stop();
    else this.start();
  }

  protected startDrag(event: PointerEvent): void {
    this.stop();
    this.dragX = event.clientX;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if (this.dragX === null) return;
    this.turn((event.clientX - this.dragX) * DRAG_STEP);
    this.dragX = event.clientX;
  }

  protected endDrag(): void {
    this.dragX = null;
  }

  protected turnWithKeys(event: KeyboardEvent): void {
    const step = { ArrowLeft: -KEY_STEP, ArrowRight: KEY_STEP }[event.key];
    if (!step) return;
    event.preventDefault();
    this.stop();
    this.turn(step);
  }

  private turn(degrees: number): void {
    this.angle.update((angle) => (((angle + degrees) % 360) + 360) % 360);
  }

  private start(): void {
    this.isTurning.set(true);
    let last = performance.now();
    const next = (now: number) => {
      this.turn((Math.max(now - last, 0) / 1000) * TURN_SPEED);
      last = now;
      this.frame = requestAnimationFrame(next);
    };
    this.frame = requestAnimationFrame(next);
  }

  private stop(): void {
    this.isTurning.set(false);
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
  }
}
