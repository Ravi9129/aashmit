import {
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ProductArtwork } from '@modules/products/product-cards/components/product-artwork/product-artwork';
import { ProductArtwork as ProductArtworkModel } from '@shared/models/product.model';
import { SpinScene } from '../../utils/spin-scene';

/** A product without photos, turned as a 3D shape. */
@Component({
  selector: 'app-drawing-spin',
  imports: [ProductArtwork],
  templateUrl: './drawing-spin.html',
  styleUrl: './drawing-spin.css',
})
export class DrawingSpin {
  readonly artwork = input.required<ProductArtworkModel>();
  /** Degrees. */
  readonly angle = input.required<number>();

  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly scene = signal<SpinScene | null>(null);
  /** Some browsers cannot draw in 3D. They turn the flat drawing. */
  protected readonly isFlat = signal(false);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const canvas = this.canvas()?.nativeElement;
      if (!canvas) return;
      const scene = SpinScene.create(canvas, this.artwork());
      this.scene.set(scene);
      this.isFlat.set(!scene);
      onCleanup(() => scene?.destroy());
    });
    afterRenderEffect(() => this.scene()?.draw(this.angle()));
    const redraw = () => this.scene()?.draw(this.angle());
    afterRenderEffect((onCleanup) => {
      addEventListener('resize', redraw);
      onCleanup(() => removeEventListener('resize', redraw));
    });
  }
}
