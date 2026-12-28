import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { QuantityOfferService } from '../../services/quantity-offer.service';

/** The master team sets how much more pieces save. */
@Component({
  selector: 'app-quantity-offers-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './quantity-offers-page.html',
  styleUrl: './quantity-offers-page.css',
})
export class QuantityOffersPage {
  protected readonly offer = inject(QuantityOfferService);
  protected readonly form = inject(NonNullableFormBuilder).group({
    pieces: [2, [Validators.required, Validators.min(2), Validators.max(50)]],
    percent: [5, [Validators.required, Validators.min(1), Validators.max(50)]],
  });

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { pieces, percent } = this.form.getRawValue();
    this.offer.save(Math.trunc(pieces), percent);
  }
}
