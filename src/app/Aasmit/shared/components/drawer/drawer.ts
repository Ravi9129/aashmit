import { afterRenderEffect, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Icon } from '../icon/icon';

/** Side panel built on the native dialog, which handles focus and the Escape key. */
@Component({
  selector: 'app-drawer',
  imports: [Icon],
  templateUrl: './drawer.html',
  styleUrl: './drawer.css',
})
export class Drawer {
  readonly open = input.required<boolean>();
  readonly heading = input.required<string>();
  readonly side = input<'left' | 'right'>('right');
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) {
        dialog.showModal();
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.closed.emit();
  }
}
