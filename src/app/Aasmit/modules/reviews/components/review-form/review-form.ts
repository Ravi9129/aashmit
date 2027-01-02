import { Component, effect, inject, input, linkedSignal, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { FIT_ANSWERS, FitAnswerId } from '../../data/fit-answers.data';
import { ReviewDetails } from '../../models/review.model';
import { StoreReview } from '../../models/store-review.model';
import { ReviewPhotosField } from '../review-photos-field/review-photos-field';

/** Stars, title and text. Starts with the earlier review when there is one. */

@Component({
  selector: 'app-review-form',
  imports: [FormField, ReactiveFormsModule, ReviewPhotosField],
  templateUrl: './review-form.html',
  styleUrl: './review-form.css',
})
export class ReviewForm {
  /** Asks how it fits. Only for products with sizes. */
  readonly hasSizes = input(false);
  readonly review = input<Pick<StoreReview, 'rating' | 'title' | 'text' | 'photoUrls' | 'fit'>>();
  readonly saved = output<ReviewDetails>();

  protected readonly fitAnswers = FIT_ANSWERS;
  protected readonly stars = [1, 2, 3, 4, 5];
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    rating: [0, Validators.min(1)],
    title: ['', [Validators.required, Validators.maxLength(80)]],
    text: ['', [Validators.required, Validators.maxLength(2000)]],
  });
  protected readonly photoUrls = linkedSignal(() => this.review()?.photoUrls ?? []);
  protected readonly fit = linkedSignal<FitAnswerId | undefined>(
    () => this.review()?.fit ?? undefined,
  );
  protected readonly isRatingMissing = signal(false);

  constructor() {
    effect(() => {
      const review = this.review();
      if (review) this.form.patchValue(review);
    });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    this.isRatingMissing.set(this.form.controls.rating.invalid);
    if (this.form.valid) {
      const fit = this.fit();
      this.saved.emit({
        ...this.form.getRawValue(),
        photoUrls: this.photoUrls(),
        ...(fit && { fit }),
      });
    }
  }
}
