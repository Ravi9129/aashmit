import { Component, inject, input, output, signal } from '@angular/core';

import { PhotoService } from '@shared/api/services/photo.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';

export const MAX_REVIEW_PHOTOS = 3;

/** Adds and removes the photos of a review. */
@Component({
  selector: 'app-review-photos-field',
  templateUrl: './review-photos-field.html',
  styleUrl: './review-photos-field.css',
})
export class ReviewPhotosField {
  private readonly photo = inject(PhotoService);

  readonly photoUrls = input.required<readonly string[]>();
  readonly changed = output<string[]>();
  protected readonly maximum = MAX_REVIEW_PHOTOS;
  protected readonly problem = signal('');

  protected async add(field: HTMLInputElement): Promise<void> {
    const files = [...(field.files ?? [])].slice(0, this.maximum - this.photoUrls().length);
    field.value = '';
    this.problem.set('');
    const results = await Promise.allSettled(
      files.map((file) => this.photo.upload('customer', file)),
    );
    const added = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
    const failed = results.find(({ status }) => status === 'rejected');
    if (failed) this.problem.set(apiErrorMessage((failed as PromiseRejectedResult).reason));
    if (added.length) this.changed.emit([...this.photoUrls(), ...added]);
  }

  protected remove(url: string): void {
    this.changed.emit(this.photoUrls().filter((other) => other !== url));
  }
}
