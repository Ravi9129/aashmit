import { Component, effect, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { FormField } from '@shared/components/form-field/form-field';
import { StoreDetailsService } from '@shared/services/store-details.service';

/** Company details that shoppers see in the footer, on receipts and in the policies. */
@Component({
  selector: 'app-store-details-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './store-details-form.html',
  styleUrl: './store-details-form.css',
})
export class StoreDetailsForm {
  protected readonly storeDetails = inject(StoreDetailsService);
  protected readonly action = new ApiAction();
  protected readonly isSaved = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    legalName: ['', Validators.maxLength(200)],
    address: ['', Validators.maxLength(500)],
    jurisdictionCity: ['', Validators.maxLength(100)],
    grievanceOfficer: ['', Validators.maxLength(100)],
    supportEmail: ['', [Validators.email, Validators.maxLength(254)]],
  });

  constructor() {
    effect(() => this.form.patchValue(this.storeDetails.details()));
  }

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    this.isSaved.set(false);
    if (this.form.invalid) return;
    this.isSaved.set(await this.action.run(() => this.storeDetails.save(this.form.getRawValue())));
  }
}
