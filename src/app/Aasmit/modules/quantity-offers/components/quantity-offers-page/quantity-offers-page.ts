import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { ConsolePage } from '@shared/components/console-page/console-page';
import { FormField } from '@shared/components/form-field/form-field';
import { ToggleField } from '@shared/components/toggle-field/toggle-field';
import { QuantityOffer } from '../../models/quantity-offer.model';
import { QuantityOfferService } from '../../services/quantity-offer.service';

/** The master team sets how much more pieces save. */
@Component({
  selector: 'app-quantity-offers-page',
  imports: [ConsolePage, FormField, ReactiveFormsModule, ToggleField],
  templateUrl: './quantity-offers-page.html',
  styleUrl: './quantity-offers-page.css',
})
export class QuantityOffersPage {
  private readonly quantityOffer = inject(QuantityOfferService);
  protected readonly offers = this.quantityOffer.list();
  protected readonly action = new ApiAction();
  protected readonly form = inject(NonNullableFormBuilder).group({
    pieces: [2, [Validators.required, Validators.min(2), Validators.max(50)]],
    percent: [5, [Validators.required, Validators.min(1), Validators.max(50)]],
  });

  protected async add(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { pieces, percent } = this.form.getRawValue();
    await this.save({ pieces: Math.trunc(pieces), percent, isActive: true });
  }

  protected async save(offer: QuantityOffer): Promise<void> {
    await this.action.run(() => this.quantityOffer.save(offer));
    this.offers.reload();
  }
}
