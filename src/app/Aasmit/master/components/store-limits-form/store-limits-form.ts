import { Component, effect, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiAction } from '@shared/api/utils/api-action';
import { FormField } from '@shared/components/form-field/form-field';
import { StoreLimitsService } from '../../services/store-limits.service';

/** Limits for bags, delivery, sellers and stock planning. */
@Component({
  selector: 'app-store-limits-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './store-limits-form.html',
  styleUrl: './store-limits-form.css',
})
export class StoreLimitsForm {
  private readonly storeLimits = inject(StoreLimitsService);
  protected readonly limits = this.storeLimits.limits();
  protected readonly action = new ApiAction();
  protected readonly isSaved = signal(false);

  private readonly number = (minimum: number, maximum: number) =>
    inject(NonNullableFormBuilder).control(minimum, [
      Validators.required,
      Validators.min(minimum),
      Validators.max(maximum),
    ]);
  protected readonly form = inject(NonNullableFormBuilder).group({
    maximumQuantity: this.number(1, 100),
    lowStock: this.number(0, 100),
    sponsoredFirst: this.number(0, 10),
    pointsSharePercent: this.number(0, 100),
    membershipDays: this.number(1, 3650),
    dispatchDays: this.number(0, 30),
    packingDays: this.number(1, 30),
    laterDays: this.number(0, 30),
    deliveryTries: this.number(1, 10),
    latePercent: this.number(0, 100),
    cancelledPercent: this.number(0, 100),
    returnedPercent: this.number(0, 100),
    lowestRating: this.number(0, 5),
    bigDiscountPercent: this.number(1, 100),
    problemOrders: this.number(1, 100),
    salesDays: this.number(1, 365),
    stockDays: this.number(1, 365),
    minimumStock: this.number(0, 10000),
  });

  constructor() {
    effect(() => {
      const limits = this.limits.value();
      if (limits) this.form.patchValue(limits);
    });
  }

  protected async save(): Promise<void> {
    this.form.markAllAsTouched();
    this.isSaved.set(false);
    if (this.form.invalid) return;
    this.isSaved.set(await this.action.run(() => this.storeLimits.save(this.form.getRawValue())));
  }
}
