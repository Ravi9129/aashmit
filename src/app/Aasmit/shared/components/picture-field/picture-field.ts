import { Component, input, output, signal } from '@angular/core';
import { resizeImage } from '../../utils/resize-image';

/** Chooses one picture, shows it and can remove it. */
@Component({
  selector: 'app-picture-field',
  templateUrl: './picture-field.html',
  styleUrl: './picture-field.css',
})
export class PictureField {
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly emptyText = input('No picture yet.');
  /** Empty when there is no picture. */
  readonly url = input.required<string>();
  /** Bigger pictures are made smaller, in pixels. */
  readonly longestSide = input(1200);
  readonly keepsTransparency = input(false);
  /** Empty when it was removed. */
  readonly changed = output<string>();
  protected readonly problem = signal('');

  protected async choose(field: HTMLInputElement): Promise<void> {
    const file = field.files?.[0];
    field.value = '';
    this.problem.set('');
    if (!file) return;
    try {
      const type = this.keepsTransparency() ? 'image/webp' : 'image/jpeg';
      this.changed.emit(await resizeImage(file, this.longestSide(), type));
    } catch {
      this.problem.set('Choose a JPG, PNG or WebP picture.');
    }
  }
}
