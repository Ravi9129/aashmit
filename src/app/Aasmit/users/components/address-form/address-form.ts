import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostalAddress } from '@modules/orders/models/order.model';
import { FormField } from '@shared/components/form-field/form-field';

/** New address, or changes to a saved one. */

@Component({
  selector: 'app-address-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './address-form.html',
  styleUrl: './address-form.css',
})
export class AddressForm {
  readonly address = input<PostalAddress>();
  readonly saved = output<PostalAddress>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    line1: ['', [Validators.required, Validators.pattern(/\S/)]],
    line2: [''],
    city: ['', [Validators.required, Validators.pattern(/\S/)]],
    state: ['', [Validators.required, Validators.pattern(/\S/)]],
    pinCode: ['', [Validators.required, Validators.pattern(/^[1-9]\d{5}$/)]],
  });

  constructor() {
    effect(() => {
      const address = this.address();
      if (address) this.form.patchValue(address);
    });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) this.saved.emit(this.form.getRawValue());
  }
}
