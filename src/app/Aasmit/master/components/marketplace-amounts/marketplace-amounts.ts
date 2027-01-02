import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { MasterSettings } from '../../models/marketplace-settings.model';

/** Delivery, return and payment rules as numbers. */

@Component({
  selector: 'app-marketplace-amounts',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './marketplace-amounts.html',
  styleUrl: './marketplace-amounts.css',
})
export class MarketplaceAmounts {
  readonly settings = input.required<MasterSettings>();
  readonly saved = output<Partial<MasterSettings>>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    shippingFee: [0, [Validators.required, Validators.min(0)]],
    freeShippingAbove: [0, [Validators.required, Validators.min(0)]],
    giftWrapFee: [0, [Validators.required, Validators.min(0)]],
    rewardPercent: [0, [Validators.required, Validators.min(0), Validators.max(50)]],
    referralAmount: [0, [Validators.required, Validators.min(0)]],
    onlineDiscountPercent: [0, [Validators.required, Validators.min(0), Validators.max(50)]],
    cashOnDeliveryMinimum: [0, [Validators.required, Validators.min(0)]],
    cashOnDeliveryFee: [0, [Validators.required, Validators.min(0)]],
    sellerOrderFee: [0, [Validators.required, Validators.min(0)]],
    vendorPaymentDays: [0, [Validators.required, Validators.min(0), Validators.max(180)]],
    cashOnDeliveryLimit: [0, [Validators.required, Validators.min(0)]],
    returnWindowDays: [0, [Validators.required, Validators.min(0), Validators.max(90)]],
    payoutHoldDays: [0, [Validators.required, Validators.min(0), Validators.max(90)]],
  });

  constructor() {
    effect(() => this.form.patchValue(this.settings()));
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.saved.emit(this.form.getRawValue());
  }
}
