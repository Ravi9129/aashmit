import { Component, signal } from '@angular/core';

/** Enlarges the picture inside it at the place of the mouse. */
@Component({
  selector: 'app-picture-zoom',
  templateUrl: './picture-zoom.html',
  styleUrl: './picture-zoom.css',
})
export class PictureZoom {
  protected readonly origin = signal<string | null>(null);

  protected follow(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    this.origin.set(`${x}% ${y}%`);
  }
}
