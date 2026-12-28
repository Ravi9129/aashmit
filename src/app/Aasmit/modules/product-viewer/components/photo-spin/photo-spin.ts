import { Component, computed, input } from '@angular/core';

/** Photos taken around a product. Shows the one that belongs to the angle. */
@Component({
  selector: 'app-photo-spin',
  templateUrl: './photo-spin.html',
  styleUrl: './photo-spin.css',
})
export class PhotoSpin {
  readonly imageUrls = input.required<string[]>();
  /** Degrees. */
  readonly angle = input.required<number>();

  protected readonly shownIndex = computed(() => {
    const count = this.imageUrls().length;
    return Math.round((this.angle() / 360) * count) % count;
  });
}
