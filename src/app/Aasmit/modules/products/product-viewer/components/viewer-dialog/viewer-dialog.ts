import { afterNextRender, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Icon } from '@shared/components/icon/icon';

/** A picture or the 360° view on the whole screen. */
@Component({
  selector: 'app-viewer-dialog',
  imports: [Icon],
  templateUrl: './viewer-dialog.html',
  styleUrl: './viewer-dialog.css',
})
export class ViewerDialog {
  readonly heading = input.required<string>();
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }
}
