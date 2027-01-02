import { Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField } from '@shared/components/form-field/form-field';
import { Vendor, VendorDetails } from '../../models/vendor.model';

/** Company and contact details, used by the vendor and the master team. */

@Component({
  selector: 'app-vendor-form',
  imports: [FormField, ReactiveFormsModule],
  templateUrl: './vendor-form.html',
  styleUrl: './vendor-form.css',
})
export class VendorForm {
  readonly vendor = input<Vendor | null>();
  readonly saved = output<VendorDetails>();

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    contactName: ['', [Validators.required, Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    email: ['', Validators.email],
    address: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  constructor() {
    effect(() => {
      const vendor = this.vendor();
      if (vendor) this.form.patchValue(vendor);
    });
  }

  protected save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.saved.emit(this.form.getRawValue());
    if (!this.vendor()) this.form.reset();
  }
}
