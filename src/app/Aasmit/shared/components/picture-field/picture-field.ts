import { Component, inject, input, output, signal } from '@angular/core';
import { PhotoService } from '@shared/api/services/photo.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { UserRole } from '@users/core/models/session.model';
import { resizeImage } from '../../utils/resize-image';

/** Chooses one picture, shows it and can remove it. */
@Component({
  selector: 'app-picture-field',
  templateUrl: './picture-field.html',
  styleUrl: './picture-field.css',
})
export class PictureField {
  private readonly photo = inject(PhotoService);

  readonly label = input.required<string>();
  readonly hint = input('');
  readonly emptyText = input('No picture yet.');
  /** Empty when there is no picture. */
  readonly url = input.required<string>();
  /** Who sends the picture. */
  readonly role = input<UserRole>('master');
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
    let picture: Blob;
    try {
      const type = this.keepsTransparency() ? 'image/webp' : 'image/jpeg';
      picture = await resizeImage(file, this.longestSide(), type);
    } catch {
      this.problem.set('Choose a JPG, PNG or WebP picture.');
      return;
    }
    try {
      this.changed.emit(await this.photo.upload(this.role(), picture));
    } catch (error) {
      this.problem.set(apiErrorMessage(error));
    }
  }
}
