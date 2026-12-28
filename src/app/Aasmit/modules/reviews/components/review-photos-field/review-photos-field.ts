import { Component, input, output, signal } from '@angular/core';

import { resizeImage } from '@shared/utils/resize-image';

export const MAX_REVIEW_PHOTOS = 3;

/** Adds and removes the photos of a review. */
@Component({
  selector: 'app-review-photos-field',
  templateUrl: './review-photos-field.html',
  styleUrl: './review-photos-field.css',
})
export class ReviewPhotosField {
  readonly photoUrls = input.required<readonly string[]>();
  readonly changed = output<string[]>();
  protected readonly maximum = MAX_REVIEW_PHOTOS;
  protected readonly problem = signal('');

  protected async add(field: HTMLInputElement): Promise<void> {
    const files = [...(field.files ?? [])].slice(0, this.maximum - this.photoUrls().length);
    field.value = '';
    this.problem.set('');
    const results = await Promise.allSettled(files.map((file) => resizeImage(file)));
    const added = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
    if (added.length < files.length) this.problem.set('Choose a JPG, PNG or WebP picture.');
    if (added.length) this.changed.emit([...this.photoUrls(), ...added]);
  }

  protected remove(url: string): void {
    this.changed.emit(this.photoUrls().filter((other) => other !== url));
  }
}
