import { DecimalPipe } from '@angular/common';
import { Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { GiftCardDetails } from '../../models/gift-card.model';

const AMOUNTS = [500, 1000, 2000, 5000];

/** Amount, name and message of a new gift card. */
@Component({
  selector: 'app-gift-card-form',
  imports: [DecimalPipe, FormField, ReactiveFormsModule],
  templateUrl: './gift-card-form.html',
  styleUrl: './gift-card-form.css',
})
export class GiftCardForm {
  readonly sent = output<GiftCardDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly amounts = AMOUNTS;
  protected readonly form = this.fb.group({
    amount: [AMOUNTS[1], [Validators.required, Validators.min(100), Validators.max(10000)]],
    recipientName: ['', [Validators.required, Validators.pattern(/\S/)]],
    message: ['', Validators.maxLength(200)],
  });

  protected send(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.sent.emit(this.form.getRawValue());
  }
}
